import Icon from './Icons.jsx'

export default function Brands() {
  return (
    <div className="brands" role="img" aria-label="Trusted by Shopify, Google, Airbnb and Microsoft">
      <span className="brand-logo">
        <Icon name="bag" size={17} strokeWidth={1.8} />
        shopify
      </span>
      <span className="brand-logo">Google</span>
      <span className="brand-logo brand-logo--lower">airbnb</span>
      <span className="brand-logo">
        <span className="brand-logo__grid" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        Microsoft
      </span>
    </div>
  )
}
