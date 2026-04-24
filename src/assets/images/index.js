// 이미지 파일을 추가할 때 여기에 등록하세요
const modules = import.meta.glob('./*', { eager: true })

export function getImage(filename) {
  const key = `./${filename}`
  return modules[key]?.default ?? null
}
