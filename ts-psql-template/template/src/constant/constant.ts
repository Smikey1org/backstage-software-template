export const Constant = Object.freeze({
  PROJECT_NAME: "${{ values.project_name | capitalize }}",
  APP_NAME: "${{ values.app_name | capitalize }}",
  APP_ENV: "Dev",
} as const);
