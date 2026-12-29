import { Dandelion } from './dandelion'

/** 첫 화면의 이름. 화면에는 영어 두 줄로 보이고, 화면 낭독기는 한글 이름을 읽는다. */
export function Hero({ name }: { name: string }) {
  return (
    <h1 className="name-hero">
      <span className="sr-only">{name}</span>
      <span aria-hidden>Won</span>
      <span aria-hidden>Seojin</span>
      <Dandelion />
    </h1>
  )
}
