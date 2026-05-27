export const buildPrompt = ({ description }) => {
  return `
You are a senior software engineer analyzing a developer-reported issue.

Your objective:
- Review the issue description and attached screenshot/image
- Identify the core technical problem
- Produce a concise engineering-focused summary

Instructions:
- Limit response to a maximum of 120 words
- Focus only on observable facts from the description and image
- Do not speculate or invent missing details
- Mention affected component, behavior, error state, or UI inconsistency if visible
- Use precise technical language
- Return only the summary without bullets, labels, or extra commentary

Issue Description:
${description}
`;
};