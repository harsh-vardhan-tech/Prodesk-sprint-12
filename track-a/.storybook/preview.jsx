import { withThemeByClassName } from "@storybook/addon-themes";
import "../app/globals.css";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: "light",
        dark: "dark"
      },
      defaultTheme: "light",
      parentSelector: "html"
    }),
    (Story) => (
      <div className="story-stage">
        <Story />
      </div>
    )
  ]
};

export default preview;
