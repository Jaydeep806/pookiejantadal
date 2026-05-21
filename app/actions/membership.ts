'use server';

import { prisma } from '../../lib/prisma';

export async function registerMember(data: {
  fn: string;
  ln: string;
  email: string;
  state: string;
  prof: string;
  issue: string;
  memberId: string;
}) {
  try {
    if (!data.fn || !data.ln || !data.email || !data.state || !data.prof) {
      return { success: false, error: 'Missing required fields' };
    }

    const member = await prisma.member.create({
      data: {
        firstName: data.fn,
        lastName: data.ln,
        email: data.email,
        state: data.state,
        profession: data.prof,
        issue: data.issue,
        memberId: data.memberId,
      },
    });

    return { success: true, member };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { success: false, error: 'This email is already registered.' };
    }
    return { success: false, error: 'Something went wrong. Please try again.' };
  }
}