import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Landing.module.css';
import StorefrontLayout from '../components/StorefrontLayout';

const categories = [
  { label: 'Makeup', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=85' },
  { label: 'Skincare', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=300&q=85' },
  { label: 'Haircare', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=85' },
  { label: 'Fragrance', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=300&q=85' },
  { label: 'Bath & Body', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=300&q=85' },
  { label: 'Wellness', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=300&q=85' },
];

const products = [
  { brand: 'Glow Recipe', name: 'Watermelon Glow Niacinamide Dew Drops', price: 'Rs. 2,450', oldPrice: 'Rs. 2,850', discount: '14% off', image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=85' },
  { brand: 'Rare Beauty', name: 'Soft Pinch Liquid Blush - Happy', price: 'Rs. 2,850', oldPrice: '', discount: 'Bestseller', image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=700&q=85' },
  { brand: 'The Ordinary', name: 'Hyaluronic Acid 2% + B5', price: 'Rs. 1,150', oldPrice: 'Rs. 1,300', discount: '12% off', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=85' },
  { brand: 'Sol de Janeiro', name: 'Brazilian Bum Bum Cream', price: 'Rs. 3,200', oldPrice: '', discount: 'New launch', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=85' },
];

function Icon({ name }: { name: 'search' | 'bag' | 'user' | 'heart' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.2 3.1-5 7-5s6.3 1.8 7 5" /></>,
    heart: <path d="M20.8 8.9c0 5.2-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.9A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.7Z" />,
  };
  return <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{paths[name]}</svg>;
}

function SectionHeading({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: string }) {
  return <div className={styles.sectionHeading}><div>{eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}<h2>{title}</h2></div>{action && <button className={styles.textButton}>{action} <span aria-hidden="true">-&gt;</span></button>}</div>;
}

function ProductCard({ product }: { product: typeof products[number] }) {
  return <article className={styles.productCard}>
    <div className={styles.productImage}><img src={product.image} alt={product.name} /><button className={styles.favorite} aria-label={`Add ${product.name} to wishlist`}><Icon name="heart" /></button><span className={styles.productTag}>{product.discount}</span></div>
    <div className={styles.productInfo}><span className={styles.productBrand}>{product.brand}</span><h3>{product.name}</h3><div className={styles.priceRow}><strong>{product.price}</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div><button className={styles.addButton}>Add to bag</button></div>
  </article>;
}

export default function Landing() {
  const navigate = useNavigate();
  return (
    <StorefrontLayout>
      <main>
        <section className={styles.heroBanner}>
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1800&q=88" alt="Makeup brushes and cosmetics" />
          <div className={styles.heroCopy}><span className={styles.heroKicker}>The everyday edit</span><h1>Beauty that<br /><em>feels like you.</em></h1><p>Thoughtfully chosen essentials for your most luminous self.</p><button className={styles.darkButton} onClick={() => navigate('/register')}>Shop the edit <span aria-hidden="true">-&gt;</span></button></div>
        </section>

        <section id="categories" className={styles.section}><SectionHeading eyebrow="Find your ritual" title="Shop by category" action="View all" /><div className={styles.categoryGrid}>{categories.map((category) => <button className={styles.category} key={category.label}><img src={category.image} alt="" /><span>{category.label}</span><small>Explore <span aria-hidden="true">-&gt;</span></small></button>)}</div></section>

        <section id="products" className={`${styles.section} ${styles.paleSection}`}><SectionHeading eyebrow="Curated for you" title="The good stuff" action="Shop all" /><div className={styles.productGrid}>{products.map((product) => <ProductCard product={product} key={product.name} />)}</div></section>

        <section id="journal" className={styles.editorial}><div className={styles.editorialCopy}><span className={styles.eyebrow}>Luma journal</span><h2>Your skin,<br /><em>but better.</em></h2><p>Small rituals, considered ingredients, and a little more time for yourself. Discover our guide to building a routine that stays with you.</p><button className={styles.lightButton}>Read the journal <span aria-hidden="true">-&gt;</span></button></div><img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1000&q=85" alt="Skincare products arranged on a sunny table" /></section>
      </main>
    </StorefrontLayout>
  );
}
