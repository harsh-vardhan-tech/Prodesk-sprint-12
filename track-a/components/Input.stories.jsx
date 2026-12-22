import Input from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password"]
    },
    disabled: { control: "boolean" },
    onChange: { action: "changed" }
  }
};

export default meta;

export const Default = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    type: "text",
    disabled: false
  }
};

export const WithHelper = {
  args: {
    label: "Work Email",
    placeholder: "name@company.com",
    type: "email",
    helperText: "We will never share your email."
  }
};

export const WithError = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    error: "Password must be at least 8 characters."
  }
};

export const Disabled = {
  args: {
    label: "Workspace ID",
    placeholder: "ws-10492",
    disabled: true
  }
};
