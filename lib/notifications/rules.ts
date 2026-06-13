export const shouldCreateStrongMatchAlert = (score: number) => score >= 80;
export const savedOpportunityKey = (userProfileId: string, opportunityId: string) => `${userProfileId}:${opportunityId}`;
