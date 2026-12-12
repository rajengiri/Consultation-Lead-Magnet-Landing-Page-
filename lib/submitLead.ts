export type LeadData = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
  company: string;
};

export const flodeskFormConfig = {
  id: "6b1d207fb9c91bae93671803",
  rootClass: "ff-6b1d207fb9c91bae93671803",
  action: "https://form.flodesk.com/forms/6b1d207fb9c91bae93671803/submit",
  submitEndpoint: "https://form.flodesk.com/forms/6b1d207fb9c91bae93671803/submit",
  successRedirect: "https://consultation.digitalrajen.com/thank-you",
  encodedConfig:
    "eyJ0cmlnZ2VyIjp7Im1vZGUiOiJpbW1lZGlhdGVseSIsInZhbHVlIjowfSwib25TdWNjZXNzIjp7Im1vZGUiOiJyZWRpcmVjdCIsIm1lc3NhZ2UiOiIiLCJyZWRpcmVjdFVybCI6Imh0dHBzOi8vY29uc3VsdGF0aW9uLmRpZ2l0YWxyYWplbi5jb20vdGhhbmsteW91In0sImNvaSI6ZmFsc2UsInNob3dGb3JSZXR1cm5WaXNpdG9ycyI6dHJ1ZSwibm90aWZpY2F0aW9uIjp0cnVlLCJnZHByIjp7ImFjY2VwdHNNYXJrZXRpbmciOmZhbHNlLCJwcml2YWN5UG9saWN5Ijp7ImVuYWJsZWQiOmZhbHNlLCJtYW5kYXRvcnkiOmZhbHNlfX0sInRyYWNraW5nQ29uZmlnIjp7Im1ldGFQaXhlbElkIjoiIiwiY29va2llQmFubmVyRW5hYmxlZCI6ZmFsc2UsImdvb2dsZUFuYWx5dGljc0lkIjoiIn19",
  fieldNames: {
    fullName: "firstName",
    email: "email",
    activeEmail: "fields.activeEmail",
    whatsapp: "fields.whatsappNumber",
    businessName: "fields.businessName",
    website: "fields.websiteOrFacebookUrl",
    message: "fields.anythingYouWantToSay",
    honeypot: "confirm_email_address",
  },
} as const;
