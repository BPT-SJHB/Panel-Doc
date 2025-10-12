import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/sjhb-panel/blog',
    component: ComponentCreator('/sjhb-panel/blog', '887'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/archive',
    component: ComponentCreator('/sjhb-panel/blog/archive', 'a67'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/authors',
    component: ComponentCreator('/sjhb-panel/blog/authors', '9b6'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/sjhb-panel/blog/authors/all-sebastien-lorber-articles', '2e2'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/authors/yangshun',
    component: ComponentCreator('/sjhb-panel/blog/authors/yangshun', 'c97'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/first-blog-post',
    component: ComponentCreator('/sjhb-panel/blog/first-blog-post', '240'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/long-blog-post',
    component: ComponentCreator('/sjhb-panel/blog/long-blog-post', '77c'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/mdx-blog-post',
    component: ComponentCreator('/sjhb-panel/blog/mdx-blog-post', '2c2'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/tags',
    component: ComponentCreator('/sjhb-panel/blog/tags', 'a82'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/tags/docusaurus',
    component: ComponentCreator('/sjhb-panel/blog/tags/docusaurus', 'ecb'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/tags/facebook',
    component: ComponentCreator('/sjhb-panel/blog/tags/facebook', '1a1'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/tags/hello',
    component: ComponentCreator('/sjhb-panel/blog/tags/hello', '001'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/tags/hola',
    component: ComponentCreator('/sjhb-panel/blog/tags/hola', '18b'),
    exact: true
  },
  {
    path: '/sjhb-panel/blog/welcome',
    component: ComponentCreator('/sjhb-panel/blog/welcome', '47a'),
    exact: true
  },
  {
    path: '/sjhb-panel/markdown-page',
    component: ComponentCreator('/sjhb-panel/markdown-page', '636'),
    exact: true
  },
  {
    path: '/sjhb-panel/docs',
    component: ComponentCreator('/sjhb-panel/docs', '3e7'),
    routes: [
      {
        path: '/sjhb-panel/docs',
        component: ComponentCreator('/sjhb-panel/docs', '16b'),
        routes: [
          {
            path: '/sjhb-panel/docs',
            component: ComponentCreator('/sjhb-panel/docs', '6d9'),
            routes: [
              {
                path: '/sjhb-panel/docs/category/tutorial---basics',
                component: ComponentCreator('/sjhb-panel/docs/category/tutorial---basics', 'd9a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/category/tutorial---extras',
                component: ComponentCreator('/sjhb-panel/docs/category/tutorial---extras', '553'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/intro',
                component: ComponentCreator('/sjhb-panel/docs/intro', 'a42'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/congratulations', 'e6d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/create-a-blog-post', '47a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/create-a-document', 'ae0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/create-a-page', 'b05'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/deploy-your-site', '5cf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-basics/markdown-features', '8b4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-extras/manage-docs-versions', '5dc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/sjhb-panel/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/sjhb-panel/docs/tutorial-extras/translate-your-site', 'b2f'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/sjhb-panel/',
    component: ComponentCreator('/sjhb-panel/', '064'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
