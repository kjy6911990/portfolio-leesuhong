import { useFadeIn } from '../hooks/useFadeIn'
import styles from './Copywriting.module.css'

const copies = [
  {
    num: '01',
    headline: 'SMOQUEEN – 연기 안나는 담배',
    body: '만약 연기가 안 나는 담배의 이름을 짓는다면? 흡연을 하는 여성들에 대한 부정적인 시선을 바꿀 수 있는 제품이라 생각하여 타겟을 설정해 smoking의 철자에서 king을 queen으로 바꿈.',
  },
  {
    num: '02',
    headline: '제 인생은 소금처럼 짠 맛입니다. – 자기소개',
    body: '소금은 아주 필요한 식재료 중 하나다. 허나 소금만 먹게 되면 너무 짜기에 먹기가 힘들 수 있다. 그렇지만, 다른 음식에 곁들여진다면 그 음식의 간을 도와주고 더욱 맛있어지도록 만들어주는 조미료이다. 그래서 나는 어질게 놓인 식탁이라는 세상에서 아직 간이 맞춰지지 않는 반찬들의 간을 맞춰주는 소금이라고 한 것.',
  },
  {
    num: '03',
    headline: '제주, 더 자주 – 여행지 슬로건',
    body: '제주도를 여행하면서 만들어 본 슬로건. 국내 여행지 중 가장 많이 찾는 곳의 특징과 제주의 rhyme을 맞추어 더 자주 올 수 있는 여행지가 되자는 뜻으로 만듦.',
  },
]

export default function Copywriting() {
  const ref = useFadeIn()

  return (
    <section id="copywriting" ref={ref} style={{ position: 'relative' }}>
      <div className={styles.sectionLabel}>PROJECT DETAILS</div>
      <div className="container">
        <div className="fade-in">
          <h2 className={styles.title}>개인 카피라이팅</h2>
          <p className={styles.subTitle}>"같은 것을 보고 다른 것을 읽는 것"</p>
        </div>

        <div className={styles.list}>
          {copies.map((c, i) => (
            <div key={c.num} className={`${styles.item} fade-in fade-in-delay-${i + 1}`}>
              <div className={styles.itemHeader}>
                <span className={styles.numBox}>{c.num}</span>
                <h3 className={styles.headline}>{c.headline}</h3>
              </div>
              <p className={styles.body}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
