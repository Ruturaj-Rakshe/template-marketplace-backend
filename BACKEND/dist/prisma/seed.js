"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const prisma_1 = require("../src/lib/prisma");
async function main() {
    const templates = await prisma_1.prisma.template.createMany({
        data: [
            {
                id: '550e8400-e29b-41d4-a716-446655440001',
                templateName: 'Premium React Dashboard',
                templatePrice: 49.99,
                templateAvailability: 'AVAILABLE'
            },
            {
                id: '550e8400-e29b-41d4-a716-446655440002',
                templateName: 'E-commerce Landing Page',
                templatePrice: 29.99,
                templateAvailability: 'AVAILABLE'
            },
            {
                id: '550e8400-e29b-41d4-a716-446655440003',
                templateName: 'SaaS Starter Kit',
                templatePrice: 99.99,
                templateAvailability: 'AVAILABLE'
            }
        ]
    });
    await prisma_1.prisma.templateMetadata.createMany({
        data: [
            {
                templateId: '550e8400-e29b-41d4-a716-446655440001',
                templateHeader: 'Complete Admin Dashboard Solution',
                templateDescription: 'Modern React dashboard with charts, tables, and authentication',
                author: 'John Doe'
            },
            {
                templateId: '550e8400-e29b-41d4-a716-446655440002',
                templateHeader: 'Convert Visitors to Customers',
                templateDescription: 'High-converting landing page template with modern design',
                author: 'Jane Smith'
            },
            {
                templateId: '550e8400-e29b-41d4-a716-446655440003',
                templateHeader: 'Launch Your SaaS Fast',
                templateDescription: 'Complete SaaS template with authentication, billing, and dashboards',
                author: 'Tech Team'
            }
        ]
    });
    console.log('Seed data created successfully');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma_1.prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map