"use client";

import { useState } from "react";
import { experiences } from "@/data/experience";

const techCategories = [
  {
    label: "Languages",
    items: [
      {
        name: "JavaScript",
        tag: "ES6+ / Web",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F7DF1E]" fill="currentColor">
            <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
          </svg>
        ),
      },
      {
        name: "TypeScript",
        tag: "Type Safety",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3178C6]" fill="currentColor">
            <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
          </svg>
        ),
      },
      {
        name: "Python",
        tag: "AI & Scripting",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3776AB]" fill="currentColor">
            <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.031v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.044 1.044 0 1 1 0 2.088 1.044 1.044 0 0 1 0-2.088zm3.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.031v2.867s.109 3.42-3.35 3.42H9.45s-3.24-.052-3.24 3.148v5.295S5.72 24 12.086 24zm3.206-1.85a1.044 1.044 0 1 1 0-2.088 1.044 1.044 0 0 1 0 2.088z" />
          </svg>
        ),
      },
      {
        name: "C",
        tag: "Systems & Embedded",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#A8B9CC]" fill="currentColor">
            <path d="M12 1.5l9.093 5.25v10.5L12 22.5l-9.093-5.25V6.75L12 1.5zm0 5.25a5.25 5.25 0 1 0 4.546 7.875l-2.273-1.312A2.625 2.625 0 1 1 12 9.375c.976 0 1.825.533 2.273 1.313l2.273-1.313A5.243 5.243 0 0 0 12 6.75z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Frontend",
    items: [
      {
        name: "React.js",
        tag: "UI Architecture",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "Next.js",
        tag: "App Router / SSR",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
            <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" />
          </svg>
        ),
      },
      {
        name: "Tailwind CSS",
        tag: "Design Systems",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#38BDF8]" fill="currentColor">
            <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
          </svg>
        ),
      },
      {
        name: "GSAP",
        tag: "Animations",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#88CE02]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8m-4-4l4 4-4 4" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Backend & Databases",
    items: [
      {
        name: "Node.js",
        tag: "APIs & Runtime",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#5FA04E]" fill="currentColor">
            <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z" />
          </svg>
        ),
      },
      {
        name: "REST APIs",
        tag: "Backend Services",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#d9d9d9]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        name: "PostgreSQL",
        tag: "PostGIS / Relational",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#4169E1]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
            <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
          </svg>
        ),
      },
      {
        name: "Redis",
        tag: "Caching & Rate Limit",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#DC382D]" fill="currentColor">
            <path d="M12 2L2 6.5l10 4.5 10-4.5L12 2zm0 7.2L2 13.7l10 4.5 10-4.5-10-4.5zm0 6.8L2 20.5 12 25l10-4.5-10-4.5z" transform="translate(0 -1.5) scale(1 0.92)" />
          </svg>
        ),
      },
      {
        name: "Docker",
        tag: "Containers",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#2496ED]" fill="currentColor">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.185.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "AI & Edge",
    items: [
      {
        name: "Gemini / Gemma",
        tag: "Multimodal AI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#8E75FF]" fill="currentColor">
            <path d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12Z" />
          </svg>
        ),
      },
      {
        name: "YOLO11",
        tag: "Object Detection",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#00FFFF]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h2m10 0h2a2 2 0 012 2v2m0 10v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ),
      },
      {
        name: "TensorRT",
        tag: "FP16 Inference",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#76B900]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
      },
      {
        name: "OpenCV",
        tag: "Computer Vision",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#5C3EE8]" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="12" cy="6.5" r="3.2" stroke="#EF4444" />
            <circle cx="7" cy="16.5" r="3.2" stroke="#22C55E" />
            <circle cx="17" cy="16.5" r="3.2" stroke="#3B82F6" />
          </svg>
        ),
      },
      {
        name: "NVIDIA Jetson",
        tag: "Edge AI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#76B900]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="5" y="5" width="14" height="14" rx="2" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
            <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Tools & Hardware",
    items: [
      {
        name: "Git & GitHub",
        tag: "Version Control",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        ),
      },
      {
        name: "Vercel",
        tag: "Edge Deployment",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path d="M24 22.525H0l12-21.05 12 21.05z" />
          </svg>
        ),
      },
      {
        name: "Figma",
        tag: "UI/UX Design",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#F24E1E" />
            <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" fill="#FF7262" />
            <path d="M12 12a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1ABCFE" />
            <path d="M5.25 18.75A3.25 3.25 0 0 1 8.5 15.5H12v3.25a3.25 3.25 0 1 1-6.75 0Z" fill="#0ACF83" />
            <path d="M5.25 12A3.25 3.25 0 0 1 8.5 8.5H12v7H8.5A3.25 3.25 0 0 1 5.25 12Z" fill="#A259FF" />
          </svg>
        ),
      },
      {
        name: "Arduino",
        tag: "Microcontrollers",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#00979D]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="7.5" cy="12" r="4.5" />
            <circle cx="16.5" cy="12" r="4.5" />
            <path strokeLinecap="round" d="M6 12h3M15 12h3M16.5 10.5v3" />
          </svg>
        ),
      },
      {
        name: "Raspberry Pi",
        tag: "Single-Board",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C51A4A]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="14" r="6" />
            <path strokeLinecap="round" d="M12 8c-1.5-2.5-4-3-5-2 1 2 2.5 2.5 5 2zm0 0c1.5-2.5 4-3 5-2-1 2-2.5 2.5-5 2z" />
          </svg>
        ),
      },
      {
        name: "ESP32",
        tag: "IoT & Wireless",
        icon: (
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7352C]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="6" y="6" width="12" height="12" rx="2" />
            <path strokeLinecap="round" d="M9 10.5a4.5 4.5 0 016 0M10.75 13a2 2 0 012.5 0" />
          </svg>
        ),
      },
    ],
  },
];

export default function AboutSections() {
  const [activeExpId, setActiveExpId] = useState(experiences[0].id);
  const activeExp = experiences.find((e) => e.id === activeExpId) || experiences[0];

  return (
    <>
      {/* Creative Experience Section */}
      <section id="experience" className="relative z-10 py-16 px-6 md:px-20 lg:px-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[#888] text-xs uppercase tracking-widest mb-2 font-mono">
              / experience.log
            </p>
            <h2 className="text-[#d3d3d3] text-xl md:text-2xl font-semibold">
              Professional Experience
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-mono text-[#9a9a9a] border border-[#2d2d2d] bg-[#0c0c0c] px-3 py-1.5 rounded-full self-start md:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {experiences.length} Roles · 2023 – Present
          </span>
        </div>

        {/* Mobile Accordion Layout */}
        <div className="lg:hidden space-y-3">
          {experiences.map((exp, index) => {
            const isSelected = exp.id === activeExpId;
            return (
              <div
                key={exp.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? "bg-[#111] border-[#666]"
                    : "bg-[#0a0a0a] border-[#262626]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveExpId(isSelected ? "" : exp.id)}
                  className="w-full text-left p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#888]">
                        0{index + 1} · {exp.period}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                            : "border-[#333] bg-[#141414] text-[#888]"
                        }`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <h3 className={`font-semibold text-base ${isSelected ? "text-white" : "text-[#cfcfcf]"}`}>
                      {exp.role}
                    </h3>
                    <p className="text-xs text-[#8e8e8e] mt-0.5">{exp.org}</p>
                  </div>

                  <svg
                    className={`w-4 h-4 text-[#888] shrink-0 mt-1 transition-transform duration-300 ${
                      isSelected ? "rotate-180 text-white" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-5 pt-3 border-t border-[#222] space-y-4">
                      <p className="text-[#777] text-xs font-mono">
                        {exp.location} · {exp.duration}
                      </p>

                      {exp.previousRole && (
                        <div className="px-3 py-2 rounded-lg bg-[#161616] border border-[#262626] text-xs font-mono text-[#a3a3a3]">
                          ↳ {exp.previousRole}
                        </div>
                      )}

                      <p className="text-[#b8b8b8] text-xs leading-relaxed">
                        {exp.summary}
                      </p>

                      <ul className="space-y-2">
                        {exp.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-[#a8a8a8] leading-relaxed">
                            <span className="text-[#ff4343] font-mono text-[10px] mt-0.5 shrink-0">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#161616] border border-[#2a2a2a] text-[#d3d3d3]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Split Timeline + Inspector */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Timeline Selector */}
          <div className="lg:col-span-5 space-y-3 relative">
            {/* Vertical timeline rail */}
            <div className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-[#262626]" />

            {experiences.map((exp, index) => {
              const isSelected = exp.id === activeExpId;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveExpId(exp.id)}
                  className={`w-full text-left relative sm:pl-12 p-5 rounded-xl border transition-all duration-300 ${
                    isSelected
                      ? "bg-[#111] border-[#666] shadow-[0_0_25px_rgba(255,255,255,0.04)]"
                      : "bg-[#0a0a0a] border-[#262626] hover:border-[#444]"
                  }`}
                >
                  {/* Timeline node */}
                  <span
                    className={`hidden sm:flex absolute left-[13px] top-6 w-3.5 h-3.5 rounded-full border-2 items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-white border-white"
                        : "bg-[#0a0a0a] border-[#555]"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono text-[#888]">
                      0{index + 1} · {exp.period}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                          : "border-[#333] bg-[#141414] text-[#888]"
                      }`}
                    >
                      {exp.status}
                    </span>
                  </div>

                  <h3 className={`font-semibold text-base transition-colors ${isSelected ? "text-white" : "text-[#cfcfcf]"}`}>
                    {exp.role}
                  </h3>
                  <p className="text-xs text-[#8e8e8e] mt-0.5">{exp.org}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Experience Inspector */}
          <div className="lg:col-span-7 border border-[#333] rounded-xl bg-[#0c0c0c] p-6 md:p-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#1f1f1f]">
              <div>
                <h3 className="text-white text-lg md:text-xl font-semibold">
                  {activeExp.role}
                </h3>
                <p className="text-[#9a9a9a] text-xs md:text-sm mt-0.5">
                  {activeExp.org} · <span className="font-mono text-[#777]">{activeExp.period} ({activeExp.duration})</span>
                </p>
                <p className="text-[#777] text-xs font-mono mt-1">
                  {activeExp.location}
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#888] bg-[#141414] border border-[#2a2a2a] px-2.5 py-1 rounded-md">
                {activeExp.status}
              </span>
            </div>

            {activeExp.previousRole && (
              <div className="mb-4 px-3 py-2 rounded-lg bg-[#121212] border border-[#262626] text-xs font-mono text-[#a3a3a3]">
                ↳ {activeExp.previousRole}
              </div>
            )}

            <p className="text-[#b8b8b8] text-sm leading-relaxed mb-6">
              {activeExp.summary}
            </p>

            <div className="space-y-3 mb-6">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#777]">
                Shipped Work &amp; Impact
              </p>
              <ul className="space-y-2.5">
                {activeExp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#a8a8a8] leading-relaxed">
                    <span className="text-[#ff4343] font-mono text-xs mt-1 shrink-0">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#1f1f1f] flex flex-wrap gap-2">
              {activeExp.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#141414] border border-[#2a2a2a] text-[#d3d3d3]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section with Logos */}
      <section className="relative z-10 py-16 px-6 md:px-20 lg:px-32">
        <div className="mb-10">
          <p className="text-[#888] text-xs uppercase tracking-widest mb-2 font-mono">
            / tech-stack
          </p>
          <h2 className="text-[#d3d3d3] text-xl md:text-2xl font-semibold">
            Tools I Ship With
          </h2>
        </div>

        <div className="space-y-8">
          {techCategories.map((group) => (
            <div key={group.label} className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#777]">
                {group.label}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-3 p-3.5 rounded-xl border border-[#2b2b2b] bg-[#0b0b0b] hover:bg-[#131313] hover:border-[#555] transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#161616] border border-[#282828] group-hover:border-[#444] flex items-center justify-center shrink-0 transition-colors">
                      {tech.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[#e0e0e0] group-hover:text-white text-xs font-semibold truncate transition-colors">
                        {tech.name}
                      </p>
                      <p className="text-[#777] text-[10px] truncate">{tech.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
