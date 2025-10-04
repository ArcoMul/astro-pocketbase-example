import Card, { type Props } from "./Card.astro";

export default {
  component: Card,
};

export const Default = {
  args: { title: "Title" } satisfies Props,
};
export const Border = {
  args: { title: "Title", border: true } satisfies Props,
};
