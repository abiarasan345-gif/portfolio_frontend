import Button from '../components/Button';
export default () => (
  <div className="wrap py-24">
    <h1 className="mb-4 text-7xl text-lime">404</h1>
    <p className="mb-6">This page does not exist.</p>
    <Button to="/">Go home</Button>
  </div>
);
