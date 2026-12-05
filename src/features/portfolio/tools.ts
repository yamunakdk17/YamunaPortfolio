import type { StackGroup, Tool } from './types';

export function flattenTools(groups: StackGroup[]): Tool[] {
  let order = 0;
  return groups
    .filter((group) => group.name.trim())
    .flatMap((group) =>
      group.items.map((name) => ({
        id: `${encodeURIComponent(group.name)}:${encodeURIComponent(name)}:${order}`,
        name,
        category: group.name,
        side: group.side,
        order: order++,
      })),
    );
}

export function buildStack(tools: Tool[], previous: StackGroup[] = []): StackGroup[] {
  const ids = new Map(previous.map((group) => [group.name, group.id]));
  const groups: StackGroup[] = [];
  [...tools]
    .sort((a, b) => a.order - b.order)
    .forEach((tool) => {
      let group = groups.find((entry) => entry.name === tool.category);
      if (!group) {
        group = {
          id: ids.get(tool.category) || '',
          name: tool.category,
          side: tool.side,
          items: [],
        };
        groups.push(group);
      }
      group.items.push(tool.name);
    });
  return groups;
}

export const TOOL_BADGES: Record<string, [string, string]> = {
  React: ['Re', '#61dafb'],
  'React Router': ['RR', '#f4616d'],
  Redux: ['Rx', '#9a6bdc'],
  'Tailwind CSS': ['Tw', '#38bdf8'],
  JavaScript: ['JS', '#f0c814'],
  TypeScript: ['TS', '#3b82f6'],
  HTML5: ['H5', '#f06529'],
  CSS3: ['C3', '#3b82f6'],
  'Node.js': ['No', '#339933'],
  Express: ['Ex', '#a0a8ba'],
  MySQL: ['My', '#3d9bd0'],
  MongoDB: ['Mg', '#4fb45a'],
  PostgreSQL: ['Pg', '#5b8fc7'],
  'REST APIs': ['API', '#ee7ba0'],
  'Git and GitHub': ['Gi', '#f05032'],
  Docker: ['Dk', '#2496ed'],
  Postman: ['Pm', '#ff6c37'],
  'VS Code': ['VS', '#3b9ae8'],
  Python: ['Py', '#f0c814'],
  Java: ['Jv', '#e76f51'],
  AWS: ['AWS', '#ff9900'],
  Figma: ['Fg', '#a259ff'],
};
