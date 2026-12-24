import { BackLink } from '../components/BackLink';
import { PageHeading } from '../components/PageHeading';

export function NotFoundPage() {
  return (
    <>
      <PageHeading title="Page not found" />
      <BackLink />
    </>
  );
}