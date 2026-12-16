# API Contract — Thrift Heaven (Planned Backend Integration)

> **Status:** Frontend-Only Showcase. All data below is currently served from `src/constants/` with explicit `TODO(BE)` markers at each integration boundary.

## Planned Endpoints

| Method | Endpoint | Purpose | Request / Query | Response Shape |
|---|---|---|---|---|
| `GET` | `/api/products` | List thrift catalog items | `?q=<string>&category=<string>` | `{ data: Product[] }` |
| `GET` | `/api/reviews` | List customer reviews | — | `{ data: Review[] }` |
| `POST` | `/api/reviews` | Submit a new review | `{ name: string, rating: number, text: string }` | `{ data: Review }` |
| `POST` | `/api/newsletter` | Subscribe email to updates | `{ email: string }` | `{ message: string }` |
| `POST` | `/api/contact` | Send customer inquiry | `{ name: string, email: string, subject: string, message: string }` | `{ message: string }` |

## Core Data Shapes

- **Product:** `{ id: number, img: string, title: string, category: string, color: string, size: string, condition: string, price: number, rating: number, featured: boolean }`
- **Review:** `{ id: number, name: string, rating: number, date: string, text: string, img?: string }`
