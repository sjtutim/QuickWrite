import { expect, test } from '@playwright/test'

test('user can create project import material search and write', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: '模板' }).click()
  await page.getByLabel('模板名称').fill('活动模板')
  await page.getByLabel('模板描述').fill('用于活动发布')
  await page.getByRole('button', { name: '创建' }).click()
  await expect(page.getByText('活动模板')).toBeVisible()

  await page.getByRole('link', { name: '风格库' }).click()
  await page.getByLabel('风格名称').fill('轻快风格')
  await page.getByLabel('风格描述').fill('语气更轻松')
  await page.getByLabel('风格指引').fill('用更轻快的语气表达。')
  await page.getByRole('button', { name: '创建' }).click()
  await expect(page.getByText('轻快风格')).toBeVisible()

  await page.getByRole('link', { name: '素材库' }).click()
  await page.getByLabel('素材名称').fill('活动资料.pdf')
  await page.getByLabel('素材内容').fill('上海线下活动流程说明')
  await page.getByRole('button', { name: '选择文件' }).click()
  await expect(page.getByText('导入素材')).toBeVisible()
  await page.getByLabel('搜索素材').fill('上海')
  await expect(page.getByText('上海线下活动流程说明')).toBeVisible()

  await page.getByRole('link', { name: '项目' }).click()
  await page.getByLabel('项目名称').fill('发布稿')
  await page.getByLabel('项目描述').fill('用于产品发布')
  await page.getByRole('button', { name: '创建' }).click()
  await expect(page.getByText('发布稿')).toBeVisible()

  await page.getByRole('link', { name: '进入工作区' }).last().click()
  await expect(page.getByText('风格指引')).toBeVisible()
  await expect(page.getByText('参考素材')).toBeVisible()
  await expect(page.getByText('活动资料.pdf').first()).toBeVisible()

  const editor = page.getByLabel('富文本编辑器')
  await editor.evaluate((element, value) => {
    element.innerHTML = value
    element.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: value }))
  }, '这是最终发布稿内容')
  await expect(editor).toContainText('这是最终发布稿内容')
})
