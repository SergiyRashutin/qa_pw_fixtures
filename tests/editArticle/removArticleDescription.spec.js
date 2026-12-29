import { test } from '../_fixtures/fixtures';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';
import { DESCRIPTION_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';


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


test('Remove the article description for the existing article',
   async ({ page }) => {
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.assertClearedDescriptionField(
    DESCRIPTION_CANNOT_BE_EMPTY
  );
});
