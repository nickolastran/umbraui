'use client';

import { Breadcrumb, BreadcrumbItem } from 'umbra-ui';

export default function Demo() {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="#">Home</BreadcrumbItem>
      <BreadcrumbItem href="#">Projects</BreadcrumbItem>
      <BreadcrumbItem current>Umbra</BreadcrumbItem>
    </Breadcrumb>
  );
}
