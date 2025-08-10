import { TicketData, User, Post, ReplyDraft } from "@/types";

export const replyGenerator = {
  generateReply(
    ticket: TicketData,
    user: User,
    posts: Post[],
    tone: "friendly" | "concise"
  ): ReplyDraft {
    const { subject, description } = ticket;
    const { name, company, address } = user;

    // Truncate description if too long
    const truncatedDescription =
      description.length > 100
        ? description.substring(0, 100) + "..."
        : description;

    let greeting: string;
    let body: string;

    if (tone === "friendly") {
      greeting = `Hi ${name},`;
      body = `Thanks for reaching out about "${subject}". I've reviewed your message and account with ${company.name} in ${address.city}. 

${truncatedDescription}

Here's what I can do next:
• Investigate this issue thoroughly
• Provide you with a detailed update
• Escalate if needed to ensure quick resolution

Please confirm any extra details so I can proceed with the best solution for you. I'm here to help!`;
    } else {
      greeting = `Hello ${name},`;
      body = `Re: "${subject}" - I've reviewed your account with ${company.name} in ${address.city}.

${truncatedDescription}

Next steps:
• Investigation and resolution
• Update within 24 hours
• Escalation if needed

Please provide any additional details to expedite resolution.`;
    }

    const content = `${greeting}\n\n${body}`;

    return {
      content,
      tone,
    };
  },

  regenerateReply(
    ticket: TicketData,
    user: User,
    posts: Post[],
    tone: "friendly" | "concise"
  ): ReplyDraft {
    const { subject, description } = ticket;
    const { name, company, address } = user;

    // Truncate description if too long
    const truncatedDescription =
      description.length > 100
        ? description.substring(0, 100) + "..."
        : description;

    let greeting: string;
    let body: string;

    if (tone === "friendly") {
      // Alternative friendly variations
      const greetings = [
        `Hi ${name},`,
        `Hello ${name},`,
        `Hi there ${name},`,
        `Good day ${name},`,
      ];

      const bodies = [
        `Thank you for contacting us about "${subject}". I've taken a look at your message and your account with ${company.name} based in ${address.city}.

${truncatedDescription}

I'm here to help resolve this for you:
• I'll investigate this thoroughly
• Keep you updated on progress
• Escalate to the right team if needed

Could you share any additional context that might help me assist you better? I want to make sure we get this sorted out quickly!`,

        `Thanks for reaching out regarding "${subject}". I've reviewed your message and I can see you're a valued customer with ${company.name} in ${address.city}.

${truncatedDescription}

Here's my plan to help:
• Conduct a thorough investigation
• Provide regular updates
• Escalate if needed for faster resolution

Please let me know if there are any specific details I should focus on. I'm committed to getting this resolved for you!`,
      ];

      greeting = greetings[Math.floor(Math.random() * greetings.length)];
      body = bodies[Math.floor(Math.random() * bodies.length)];
    } else {
      // Alternative concise variations
      const greetings = [`Hello ${name},`, `Hi ${name},`, `Re: ${subject}`];

      const bodies = [
        `I've reviewed your account with ${company.name} in ${address.city}.

${truncatedDescription}

Action plan:
• Investigation and resolution
• Update within 24 hours
• Escalation if needed

Please provide additional details to expedite resolution.`,

        `Account review complete for ${company.name} in ${address.city}.

${truncatedDescription}

Resolution steps:
• Investigation underway
• 24-hour update commitment
• Escalation if required

Additional details needed for faster resolution.`,
      ];

      greeting = greetings[Math.floor(Math.random() * greetings.length)];
      body = bodies[Math.floor(Math.random() * bodies.length)];
    }

    const content = `${greeting}\n\n${body}`;

    return {
      content,
      tone,
    };
  },
};
