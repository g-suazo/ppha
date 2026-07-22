<?php
declare(strict_types=1);

$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_name('ppha_forms');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, max-age=0');

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

const MINIMUM_FORM_TIME = 3.0;
const MAXIMUM_FORM_TIME = 7200;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW = 3600;
const USER_AGENT_MAX_LENGTH = 512;

$allowedFormTypes = ['contact', 'demo', 'signup'];

function getValidatedUserAgent(): string
{
    $userAgent = trim((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''));
    $hasControlCharacters = preg_match('/[\x00-\x1F\x7F]/', $userAgent) === 1;
    $looksAutomated = preg_match(
        '/(?:curl|wget|python-requests|python-urllib|go-http-client|libwww-perl|scrapy|httpclient|headlesschrome|phantomjs)/i',
        $userAgent
    ) === 1;

    if (
        $userAgent === ''
        || strlen($userAgent) > USER_AGENT_MAX_LENGTH
        || $hasControlCharacters
        || $looksAutomated
    ) {
        respond(403, false, 'The request could not be verified.');
    }

    return $userAgent;
}

function countUrls(string $value): int
{
    $pattern = '~(?:(?:https?://|www\.)[^\s<>"]+|(?<![@\w])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?:/[^\s<>"]*)?)~iu';
    $result = preg_match_all($pattern, $value, $matches);

    return $result === false ? 0 : $result;
}

$userAgent = getValidatedUserAgent();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $requestedFormType = (string) ($_GET['formType'] ?? '');
    if (!in_array($requestedFormType, $allowedFormTypes, true)) {
        respond(400, false, 'Unknown form.');
    }

    $csrfToken = bin2hex(random_bytes(32));
    $honeypotName = 'field_' . bin2hex(random_bytes(12));
    $_SESSION['ppha_form_started'][$requestedFormType] = microtime(true);
    $_SESSION['ppha_csrf_token'][$requestedFormType] = $csrfToken;
    $_SESSION['ppha_user_agent'][$requestedFormType] = hash('sha256', $userAgent);
    $_SESSION['ppha_honeypot_name'][$requestedFormType] = $honeypotName;
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Form initialized.',
        'csrfToken' => $csrfToken,
        'honeypotName' => $honeypotName,
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: GET, POST');
    respond(405, false, 'Method not allowed.');
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 20000) {
    respond(413, false, 'Request is too large.');
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);

if (!is_array($data)) {
    respond(400, false, 'Invalid request.');
}

$formType = (string) ($data['formType'] ?? '');
$forms = [
    'contact' => [
        'subject' => 'Website - New contact request',
        'required' => ['name', 'email', 'message'],
        'limits' => ['name' => 100, 'email' => 254, 'phone' => 30, 'subject' => 150, 'message' => 2000],
        'fields' => [
            'name' => 'Name',
            'email' => 'Email',
            'phone' => 'Phone',
            'subject' => 'Subject',
            'message' => 'Message',
        ],
    ],
    'demo' => [
        'subject' => 'Website - New demo request',
        'required' => ['name', 'email', 'phone'],
        'limits' => ['name' => 100, 'email' => 254, 'phone' => 30],
        'fields' => [
            'name' => 'Name',
            'email' => 'Email',
            'phone' => 'Phone',
        ],
    ],
    'signup' => [
        'subject' => 'Website - New registration request',
        'required' => ['username', 'email', 'phone', 'password', 'websiteOption', 'activePlayers'],
        'limits' => [
            'username' => 50,
            'email' => 254,
            'phone' => 30,
            'password' => 128,
            'websiteOption' => 20,
            'activePlayers' => 7,
        ],
        'fields' => [
            'username' => 'Username',
            'email' => 'Email',
            'phone' => 'Phone',
            'password' => 'Requested password',
            'websiteOption' => 'Website option value',
            'websiteOptionTitle' => 'Website option title',
            'websiteOptionDetail' => 'Website option detail',
            'activePlayers' => 'Active players',
            'termsAccepted' => 'Terms accepted',
            'privacyAccepted' => 'Privacy policy accepted',
        ],
    ],
];

if (!isset($forms[$formType])) {
    respond(400, false, 'Unknown form.');
}

$honeypotName = (string) ($_SESSION['ppha_honeypot_name'][$formType] ?? '');
if ($honeypotName === '' || !array_key_exists($honeypotName, $data)) {
    respond(403, false, 'The form session could not be verified.');
}
if (!empty($data[$honeypotName])) {
    respond(200, true, 'Your request was sent successfully.');
}

$startedAt = (float) ($_SESSION['ppha_form_started'][$formType] ?? 0);
$elapsed = microtime(true) - $startedAt;
if ($startedAt <= 0 || $elapsed < MINIMUM_FORM_TIME || $elapsed > MAXIMUM_FORM_TIME) {
    respond(429, false, 'Please wait a few seconds before sending the form.');
}

$submittedToken = (string) ($data['csrfToken'] ?? '');
$sessionToken = (string) ($_SESSION['ppha_csrf_token'][$formType] ?? '');
if ($submittedToken === '' || $sessionToken === '' || !hash_equals($sessionToken, $submittedToken)) {
    respond(403, false, 'The form session expired. Please refresh the page and try again.');
}

$sessionUserAgent = (string) ($_SESSION['ppha_user_agent'][$formType] ?? '');
$submittedUserAgent = hash('sha256', $userAgent);
if ($sessionUserAgent === '' || !hash_equals($sessionUserAgent, $submittedUserAgent)) {
    respond(403, false, 'The form session could not be verified. Please refresh the page and try again.');
}

$form = $forms[$formType];
foreach ($form['required'] as $requiredField) {
    if (trim((string) ($data[$requiredField] ?? '')) === '') {
        respond(422, false, 'Please complete all required fields.');
    }
}

foreach ($form['limits'] as $field => $maximumLength) {
    $value = (string) ($data[$field] ?? '');
    $length = function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
    if ($length > $maximumLength) {
        respond(422, false, 'One or more fields exceed the allowed length.');
    }
}

if ($formType === 'contact' && countUrls((string) ($data['message'] ?? '')) > 2) {
    respond(422, false, 'The message can include a maximum of two links.');
}

$visitorEmail = trim((string) ($data['email'] ?? ''));
if (!filter_var($visitorEmail, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}

if ($formType === 'signup') {
    if (strlen((string) $data['password']) < 8) {
        respond(422, false, 'The password must contain at least eight characters.');
    }

    if (($data['termsAccepted'] ?? false) !== true || ($data['privacyAccepted'] ?? false) !== true) {
        respond(422, false, 'You must accept the Terms and Conditions and Privacy Policy.');
    }

    $allowedWebsiteOptions = [
        'Option 1' => [
            'title' => 'Pay Per Head Agents Websites',
            'detail' => 'Free',
        ],
        'Option 2' => [
            'title' => 'Website from Templates',
            'detail' => 'Choose a proven layout',
        ],
        'Option 3' => [
            'title' => 'Custom Made Website',
            'detail' => 'Built around your brand',
        ],
    ];
    $selectedWebsiteOption = (string) $data['websiteOption'];
    if (!isset($allowedWebsiteOptions[$selectedWebsiteOption])) {
        respond(422, false, 'Please select a valid website option.');
    }
    $data['websiteOptionTitle'] = $allowedWebsiteOptions[$selectedWebsiteOption]['title'];
    $data['websiteOptionDetail'] = $allowedWebsiteOptions[$selectedWebsiteOption]['detail'];

    $activePlayers = filter_var($data['activePlayers'], FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1, 'max_range' => 1000000],
    ]);
    if ($activePlayers === false) {
        respond(422, false, 'Please enter a valid number of active players.');
    }
}

function reserveRateLimitSlot(string $ipAddress): string
{
    $directory = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR)
        . DIRECTORY_SEPARATOR
        . 'ppha-form-rate-limit';

    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        return 'error';
    }

    $ipHash = hash('sha256', 'ppha-form-rate-limit|' . $ipAddress);
    $filePath = $directory . DIRECTORY_SEPARATOR . $ipHash . '.json';
    $handle = fopen($filePath, 'c+');

    if ($handle === false) {
        return 'error';
    }

    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return 'error';
    }

    $contents = stream_get_contents($handle);
    $storedTimestamps = json_decode($contents ?: '[]', true);
    if (!is_array($storedTimestamps)) {
        $storedTimestamps = [];
    }

    $now = time();
    $activeTimestamps = array_values(array_filter(
        $storedTimestamps,
        static fn ($timestamp): bool => is_numeric($timestamp) && (int) $timestamp > $now - RATE_LIMIT_WINDOW
    ));

    if (count($activeTimestamps) >= RATE_LIMIT_MAX_REQUESTS) {
        flock($handle, LOCK_UN);
        fclose($handle);
        return 'limited';
    }

    $activeTimestamps[] = $now;
    rewind($handle);
    ftruncate($handle, 0);
    $written = fwrite($handle, json_encode($activeTimestamps));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    @chmod($filePath, 0600);

    return $written === false ? 'error' : 'allowed';
}

$rateLimitResult = reserveRateLimitSlot((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
if ($rateLimitResult === 'limited') {
    respond(429, false, 'Too many requests were submitted. Please try again later or email support@payperheadagents.com.');
}
if ($rateLimitResult === 'error') {
    error_log('PPHA website form: rate limit storage is unavailable');
    respond(503, false, 'The form is temporarily unavailable. Please try again or email support@payperheadagents.com.');
}

$lines = [
    $form['subject'],
    str_repeat('=', strlen($form['subject'])),
    '',
];

foreach ($form['fields'] as $field => $label) {
    $value = $data[$field] ?? '';
    if (is_bool($value)) {
        $value = $value ? 'Yes' : 'No';
    }

    $value = trim(strip_tags((string) $value));
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    $lines[] = $label . ': ' . ($value !== '' ? $value : 'Not provided');
}

$lines[] = '';
$lines[] = 'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC';

$to = 'support@payperheadagents.com';
$from = 'no-reply@payperheadagents.com';
$headers = [
    'From: Pay Per Head Agents Website <' . $from . '>',
    'Reply-To: ' . $visitorEmail,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = mail($to, $form['subject'], implode("\r\n", $lines), implode("\r\n", $headers));

if (!$sent) {
    error_log('PPHA website form: mail() failed for form type ' . $formType);
    respond(500, false, 'We could not send your request. Please try again or email support@payperheadagents.com.');
}

unset($_SESSION['ppha_form_started'][$formType]);
unset($_SESSION['ppha_csrf_token'][$formType]);
unset($_SESSION['ppha_user_agent'][$formType]);
unset($_SESSION['ppha_honeypot_name'][$formType]);
respond(200, true, 'Your request was sent successfully.');
