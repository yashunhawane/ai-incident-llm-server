class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
  }
}

export const summarizeSchema = {
  parse(body = {}) {
    const description = body.description;

    if (typeof description !== "string" || description.trim().length === 0) {
      throw new ValidationError("Description is required");
    }

    return {
      description: description.trim(),
    };
  },
};
