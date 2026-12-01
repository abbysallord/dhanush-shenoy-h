import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { codeInput } from '@sanity/code-input';
import post from './schemaTypes/post';
import ArticlePreview from './components/ArticlePreview';

const projectId = import.meta.env.SANITY_STUDIO_PROJECT_ID;
if (!projectId) throw new Error('Set SANITY_STUDIO_PROJECT_ID in studio/.env before starting the writing studio.');

export default defineConfig({
  name: 'writing',
  title: 'Dhanush’s notebook',
  projectId,
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({
      structure: S => S.list().title('Notebook').items([
        S.documentTypeListItem('post').title('All articles'),
        S.listItem().title('Drafts').child(S.documentList().title('Drafts').schemaType('post').filter('_type == "post" && _id in path("drafts.**")')),
      ]),
      defaultDocumentNode: (S, { schemaType }) => schemaType === 'post'
        ? S.document().views([S.view.form().title('Write'), S.view.component(ArticlePreview).title('Preview')])
        : S.document().views([S.view.form()]),
    }),
    codeInput(),
  ],
  schema: { types: [post] },
});
