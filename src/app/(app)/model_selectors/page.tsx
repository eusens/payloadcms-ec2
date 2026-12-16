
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
    href: '/sigma-x-servopack', 
    image: '/images/servomotors.webp', // 放在 public/images/ 下
  },
  {
    id: 'servo-motors',
    title: 'Σ-X Rotary Servo Motors',
    description: 'Yaskawa Sigma-X Series Rotary Servo Motors. Find model codes, capacities, and options.',
    href: '/sigma-x-servomotor', // 假设你刚才建的文件夹叫 servo-motors
    image: '/images/servomotors.webp', // 暂用同一张图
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