import type { SideQuest } from "./sideQuests";

export const MOCK_SIDE_QUESTS: SideQuest[] = [
  {
    id: 1,
    name: "Maihaugen Open-Air Museum Hidden Stave Church",
    description:
      "Wander beyond the main town square at Maihaugen to find the quiet 12th-century Garmo Stave Church tucked among pine trees and historic wooden farmsteads.",
    address: "Maihaugvegen 1, 2609 Lillehammer",
    latitude: 61.1128,
    longitude: 10.4783,
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-01T10:00:00Z",
    destination: {
      id: 10,
      name: "Lillehammer",
      type: "TOWN",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 4, name: "Museum" },
    ],
    sources: [
      {
        id: 101,
        name: "Visit Lillehammer Local Guide",
        type: { id: 1, name: "Article" },
        author: "Astrid Lindholm",
        url: "https://visitlillehammer.com",
        pageNumber: null,
      },
    ],
    images: [
      {
        id: 201,
        imageUrl: "https://unsplash.com",
        altText:
          "Traditional wooden stave church surrounded by forest in Norway",
      },
    ],
  },
  {
    id: 2,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 3,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 4,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 5,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 6,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 7,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 8,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 9,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 10,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 11,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
  {
    id: 12,
    name: "Fåberg Rock Carvings (Helleristningene ved Drotten)",
    description:
      "Take a short riverside detour north of town along the Gudbrandsdalslågen river to spot 6,000-year-old Stone Age elk carvings etched directly into the glacial bedrock.",
    address: "Gudbrandsdalsvegen, 2625 Fåberg",
    latitude: 61.1664,
    longitude: 10.4052,
    createdAt: "2026-12-02T14:30:00Z",
    updatedAt: "2026-12-02T14:30:00Z",
    destination: {
      id: 11,
      name: "Gudbrandsdalen",
      type: "REGION",
      country: {
        id: 1,
        name: "Norway",
        countryCode: "NO",
      },
    },
    categories: [
      { id: 9, name: "History" },
      { id: 2, name: "Nature" },
    ],
    sources: [
      {
        id: 102,
        name: "Slow Travel Norway",
        type: { id: 2, name: "Book" },
        author: "Henrik Solberg",
        url: null,
        pageNumber: "142",
      },
    ],
    images: [
      {
        id: 202,
        imageUrl: "https://unsplash.com",
        altText:
          "Scenic Norwegian river valley bordered by pine forests and cliffs",
      },
    ],
  },
];
