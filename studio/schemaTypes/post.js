import { defineArrayMember, defineField, defineType } from 'sanity';

const imageFields = [
  defineField({ name: 'alt', title: 'Image description', type: 'string', description: 'Describe the image for readers using a screen reader.', validation: rule => rule.required() }),
  defineField({ name: 'caption', title: 'Caption / credit', type: 'string' }),
];

export default defineType({
  name: 'post',
  title: 'Article',
  type: 'document',
  groups: [
    { name: 'writing', title: 'Write', default: true },
    { name: 'details', title: 'Details' },
    { name: 'seo', title: 'Search & sharing' },
  ],
  initialValue: () => ({ publishedAt: new Date().toISOString(), tags: [] }),
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', group: 'writing', validation: rule => rule.required().max(140) }),
    defineField({ name: 'excerpt', title: 'Short introduction', type: 'text', rows: 3, group: 'writing', description: 'Shown below the title and on the blog index.', validation: rule => rule.required().max(300) }),
    defineField({ name: 'coverImage', title: 'Cover image', type: 'image', group: 'writing', options: { hotspot: true }, fields: imageFields }),
    defineField({
      name: 'body', title: 'Your article', type: 'array', group: 'writing', validation: rule => rule.required().min(1),
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Paragraph', value: 'normal' }, { title: 'Heading', value: 'h2' }, { title: 'Subheading', value: 'h3' }, { title: 'Quote', value: 'blockquote' }],
          lists: [{ title: 'Bullet list', value: 'bullet' }, { title: 'Numbered list', value: 'number' }],
          marks: {
            decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }, { title: 'Inline code', value: 'code' }, { title: 'Strike through', value: 'strike-through' }],
            annotations: [{ name: 'link', title: 'Link', type: 'object', fields: [{ name: 'href', title: 'URL', type: 'url', validation: rule => rule.required().uri({ scheme: ['http', 'https', 'mailto'] }) }] }],
          },
        }),
        defineArrayMember({ type: 'image', title: 'Image', options: { hotspot: true }, fields: imageFields }),
        defineArrayMember({ type: 'code', title: 'Code block', options: { withFilename: true, languageAlternatives: [
          { title: 'JavaScript', value: 'javascript' }, { title: 'TypeScript', value: 'typescript' }, { title: 'JSX', value: 'jsx' }, { title: 'TSX', value: 'tsx' }, { title: 'Python', value: 'python' }, { title: 'Shell', value: 'bash' }, { title: 'JSON', value: 'json' }, { title: 'SQL', value: 'sql' }, { title: 'HTML', value: 'markup' }, { title: 'CSS', value: 'css' }, { title: 'Plain text', value: 'text' },
        ] } }),
        defineArrayMember({ name: 'callout', title: 'Note / callout', type: 'object', fields: [
          defineField({ name: 'title', type: 'string', title: 'Heading', initialValue: 'Note' }),
          defineField({ name: 'text', type: 'text', title: 'Text', validation: rule => rule.required() }),
        ], preview: { select: { title: 'title', subtitle: 'text' } } }),
      ],
    }),
    defineField({
      name: 'slug', title: 'Article URL', type: 'slug', group: 'details',
      description: 'Generate this before publishing. Keep it stable after sharing the article.',
      options: { source: 'title', maxLength: 96 },
      validation: rule => rule.required().custom(value => {
        if (!value?.current) return true;
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)) return 'Use lowercase letters, numbers, and single hyphens.';
        return value.current === 'preview' ? 'This URL is reserved. Choose a different one.' : true;
      }),
    }),
    defineField({ name: 'publishedAt', title: 'Publication date', type: 'datetime', group: 'details', description: 'The date displayed on the article. Drafts stay private until you click Publish.', validation: rule => rule.required().custom(value => !value || new Date(value).getTime() <= Date.now() || 'Choose today or a past date. Keep future articles as drafts.') }),
    defineField({ name: 'tags', title: 'Topics', type: 'array', group: 'details', of: [{ type: 'string' }], options: { layout: 'tags' }, validation: rule => rule.unique().max(5) }),
    defineField({ name: 'seoTitle', title: 'Search title', type: 'string', group: 'seo', description: 'Optional. Uses the article title if empty.', validation: rule => rule.max(70).warning() }),
    defineField({ name: 'seoDescription', title: 'Search description', type: 'text', rows: 3, group: 'seo', description: 'Optional. Uses the short introduction if empty.', validation: rule => rule.max(160).warning() }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'excerpt', media: 'coverImage' } },
});
