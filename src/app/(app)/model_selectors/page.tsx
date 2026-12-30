
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

// 在这里维护你的选型手册列表
const modelPages = [
  {
    id: 'servopack',
    title: 'Σ-X Servopack',
    description: 'Yaskawa Sigma-X Series Servopack Model Number Selection. Includes 200V and 400V specifications.',
    // 注意路径里的空格和特殊字符。如果你文件夹改名了，这里也要对应改。
    href: '/model_selectors/sigma-x-servopack', 
    image: '/images/servomotors.webp', // 放在 public/images/ 下
  },
  {
    id: 'servo-motors',
    title: 'Σ-X Rotary Servo Motors',
    description: 'Yaskawa Sigma-X Series Rotary Servo Motors. Find model codes, capacities, and options.',
    href: '/model_selectors/sigma-x-servomotor', // 假设你刚才建的文件夹叫 servo-motors
    image: '/images/Sigma-X Series.webp', // 暂用同一张图
  },
  {
    id: 'Sigma-5_to_Sigma-7_Transition_Guide',
    title: 'Sigma-5 to Sigma-7 Transition Guide',
    description: 'Yaskawa Sigma-5 to sigma-7 Transition Guide',
    href: '/model_selectors/Sigma-5_to_Sigma-7_Transition_Guide', // 假设你刚才建的文件夹叫 servo-motors
    image: '/images/sigma-5_series.jpg', // 暂用同一张图
  },
  {
    id: 'Sigma-II_to_Sigma-7_Transition_Guide',
    title: 'Sigma-II to Sigma-7 Transition Guide',
    description: 'Yaskawa Sigma-II to Sigma-7 Transition Guide',
    href: '/model_selectors/Sigma-II_to_Sigma-7_Transition_Guide', // 假设你刚才建的文件夹叫 servo-motors
    image: '/images/yaskawa Σ-II.jpeg', // 暂用同一张图
  },
  {
  id: 'mitsubishi-hg-servo-motor',
  title: 'Mitsubishi HG Series Servo Motors',
  description: 'Model code definitions and MR-J4 amplifier combinations for HG-MR, HG-KR, HG-SR and HG-JR series.',
  href: '/model_selectors/mitsubishi-hg-servo-motor',
  image: '/images/mitsubishi-servo.webp',
},
{
  id: 'inovance-ms1-servo-motors',
  title: 'inovance ms1 servo motors',
  description: 'inovance servo motors',
  href: '/model_selectors/inovance-ms1-servo-motors',
  image: '/images/inovance-serve-motor.png',
},
];

export default function ModelSelectorHome() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Model Selection Guide</h1>
      <p className={styles.subtitle}>Select a product category to view detailed specifications</p>

      <div className={styles.grid}>
        {modelPages.map((page) => (
          <Link key={page.id} href={page.href} className={styles.card}>
            {/* 封面图 */}
            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
              <Image
                src={page.image}
                alt={page.title}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            
            {/* 卡片内容 */}
            <div className={styles.cardContent}>
              <h2 className={styles.cardTitle}>{page.title}</h2>
              <p className={styles.cardDesc}>{page.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}