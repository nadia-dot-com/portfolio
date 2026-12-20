import { Flex, Icon, List, Text } from "@chakra-ui/react";
import chakra from "@iconify-icons/devicon/chakraui";
import zustand from "@iconify-icons/devicon/zustand";
import angular from "@iconify-icons/logos/angular-icon";
import biome from "@iconify-icons/logos/biomejs-icon";
import bitbucket from "@iconify-icons/logos/bitbucket";
import css from "@iconify-icons/logos/css-3";
import cypress from "@iconify-icons/logos/cypress-icon";
import figma from "@iconify-icons/logos/figma";
import framer from "@iconify-icons/logos/framer";
import git from "@iconify-icons/logos/git-icon";
import github from "@iconify-icons/logos/github-icon";
import html from "@iconify-icons/logos/html-5";
import javascript from "@iconify-icons/logos/javascript";
import jira from "@iconify-icons/logos/jira";
import jotai from "@iconify-icons/logos/jotai";
import nextjs from "@iconify-icons/logos/nextjs-icon";
import prettier from "@iconify-icons/logos/prettier";
import react from "@iconify-icons/logos/react";
import reactQuery from "@iconify-icons/logos/react-query-icon";
import redux from "@iconify-icons/logos/redux";
import sanity from "@iconify-icons/logos/sanity";
import sass from "@iconify-icons/logos/sass";
import storybook from "@iconify-icons/logos/storybook-icon";
import tailwind from "@iconify-icons/logos/tailwindcss-icon";
import testingLibrary from "@iconify-icons/logos/testing-library";
import typescript from "@iconify-icons/logos/typescript-icon";
import vitest from "@iconify-icons/logos/vitest";
import api from "@iconify-icons/tabler/api";
import devices from "@iconify-icons/tabler/devices";
import seo from "@iconify-icons/tabler/seo";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section/Section";
import { SymbolIcon } from "@/components/SymbolIcon/SymbolIcon";
import { withLightText } from "@/utils/withLightText";
import { styles } from "./Skills.styles";

const skills = [
  { name: "TypeScript", icon: typescript },
  { name: "JavaScript", icon: javascript },
  { name: "HTML", icon: withLightText(html) },
  { name: "CSS / SCSS", icon: withLightText(css) },
  { name: "Sass", icon: sass },
  { name: "Responsive Design", icon: devices },
  { name: "Tailwind", icon: tailwind },
  { name: "Chakra UI", icon: chakra },
  { name: "React.js", icon: react },
  { name: "Next.js", icon: nextjs },
  { name: "Angular", icon: angular },
  { name: "Redux Toolkit", icon: redux },
  { name: "Zustand", icon: zustand, invert: true },
  { name: "Jotai", icon: jotai, invert: true },
  { name: "TanStack Query", icon: reactQuery },
  { name: "REST APIs", icon: api },
  { name: "Framer Motion", icon: framer, invert: true },
  { name: "Figma", icon: figma },
  { name: "SEO", icon: seo },
  { name: "Sanity (CMS)", icon: sanity },
  { name: "Git", icon: git },
  { name: "GitHub", icon: github, invert: true },
  { name: "Bitbucket", icon: bitbucket },
  { name: "Jira", icon: jira },
  { name: "Prettier", icon: prettier },
  { name: "Biome", icon: biome },
  {
    name: "Cypress (e2e)",
    icon: {
      ...cypress,
      body: cypress.body.replace(
        /fill="#[^"]*"/g,
        'fill="var(--foreground-color)"',
      ),
    },
  },
  { name: "Vitest", icon: vitest },
  { name: "Storybook", icon: storybook },
  { name: "React Testing Library", icon: testingLibrary },
];

export async function Skills() {
  const t = await getTranslations();

  return (
    <Section title={t("tools.title")} id="skills">
      <Flex {...styles.content}>
        <Text {...styles.intro}>{t("tools.text")}</Text>
        <List.Root aria-label={t("tools.title")} {...styles.list}>
          {skills.map(({ name, icon, invert }) => (
            <List.Item
              key={name}
              className="group"
              tabIndex={0}
              {...styles.item}
            >
              <Icon {...styles.icon} filter={invert ? "invert(1)" : undefined}>
                <SymbolIcon icon={icon} />
              </Icon>
              <Text {...styles.label}>{name}</Text>
            </List.Item>
          ))}
        </List.Root>
      </Flex>
    </Section>
  );
}
