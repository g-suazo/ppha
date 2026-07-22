export async function prepareForm(formType) {
  const response = await fetch(`/api/send-form.php?formType=${encodeURIComponent(formType)}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("The form could not be initialized.");
  }

  const result = await response.json();
  if (!result.csrfToken || !result.honeypotName) {
    throw new Error("The form could not be initialized.");
  }

  return {
    csrfToken: result.csrfToken,
    honeypotName: result.honeypotName,
  };
}

export async function submitForm(formType, fields, csrfToken) {
  const response = await fetch("/api/send-form.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ formType, csrfToken, ...fields }),
  });

  let result = {};

  try {
    result = await response.json();
  } catch {
    // A non-JSON response normally means PHP is not enabled or the route is misconfigured.
  }

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "We couldn't send your request. Please try again or contact support.",
    );
  }

  return result;
}
