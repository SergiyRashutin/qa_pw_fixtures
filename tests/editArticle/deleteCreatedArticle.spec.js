import { test } from '../_fixtures/fixtures';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { HomePage } from '../../src/ui/pages/HomePage';

let homePage;
let article;
let viewArticlePage;

test.beforeEach(async ({ page, user, logger }) => {
  article = generateNewArticleData(logger);
  homePage = new HomePage(page)
  viewArticlePage = new ViewArticlePage(page);
  await signUpUser(page, user);
  await createNewArticle(page, article);
});


test('Delete the existing article', 
  async () => {
  await viewArticlePage.deleteArticle();
  await homePage.assertYourFeedTabIsVisible();
});
