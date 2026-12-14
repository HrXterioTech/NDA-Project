async function registerMember(request, response) {
  const name = typeof request.body.name === "string" ? request.body.name.trim().slice(0, 100) : "";

  if (!name) {
    response.status(400).json({ ok: false, error: "Name is required" });
    return;
  }
}

module.exports = { registerMember };
