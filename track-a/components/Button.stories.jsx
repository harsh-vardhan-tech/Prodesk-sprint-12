import Button from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "danger"]
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"]
    },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" }
  }
};

export default meta;

export const Primary = {
  args: {
    label: "Save Changes",
    variant: "primary",
    size: "md",
    disabled: false
  }
};

export const Secondary = {
  args: {
    label: "Cancel",
    variant: "secondary",
    size: "md"
  }
};

export const Outline = {
  args: {
    label: "View Details",
    variant: "outline",
    size: "md"
  }
};

export const Danger = {
  args: {
    label: "Delete Item",
    variant: "danger",
    size: "md"
  }
};

export const Disabled = {
  args: {
    label: "Disabled Action",
    variant: "primary",
    disabled: true
  }
};

export const Large = {
  args: {
    label: "Get Started",
    variant: "primary",
    size: "lg"
  }
};
