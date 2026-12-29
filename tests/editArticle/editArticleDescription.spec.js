import { test } from '../_fixtures/fixtures';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let editArticlePage;
let article;
let viewArticlePage;

test.beforeEach(async ({ page, user, logger }) => {
  article = generateNewArticleData(logger);
  editArticlePage = new EditArticlePage(page);
  viewArticlePage = new ViewArticlePage(page);
  await signUpUser(page, user);
  await createNewArticle(page, article);
});


test('Edit the article description for the existing article', 
  async ({ page }) => {
  const newDesc = article.description + ' Edited description';
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.editDescriptionField(article.description, newDesc);
  await editArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.assertDescriptionFieldValue(newDesc);
});
