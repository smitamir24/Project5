// Находит картинки в src/assets по имени файла, независимо от расширения
// (png, jpg, jpeg, webp, avif). Имя файла менять нельзя, расширение — можно.
const files = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const byName = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '')
  byName[name] = url
}

export function img(name) {
  if (!byName[name]) console.warn(`Картинка "${name}" не найдена в src/assets`)
  return byName[name]
}
