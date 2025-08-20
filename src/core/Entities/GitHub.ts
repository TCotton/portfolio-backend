import { Schema } from "effect"

export class GitHub extends Schema.Class<GitHub>("GitHub")({
  id: Schema.Number,
  login: Schema.String,
  name: Schema.String,
  html_url: Schema.String,
  url: Schema.String
}) {}
