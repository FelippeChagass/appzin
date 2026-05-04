"use client";
import { useState } from "react";
import Link from "next/link";
import { CURRICULOS_MOCK, Curriculo } from "@/lib/data";
import { Mail, Phone, Briefcase } from "lucide-react";

export default function VisualizarPage() {
  const [curriculos] = useState<Curriculo[]>(CURRICULOS_MOCK);
  const [busca, setBusca] = useState("");

  const filtrados = curriculos.filter(
    (c) =>
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.cargo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Currículos</h1>
        <Link
          href="/curriculos/cadastrar"
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
        >
          + Cadastrar
        </Link>
      </div>

      <input
        type="text"
        placeholder="Buscar por nome ou cargo..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="w-full mb-6 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
      />

      {filtrados.length === 0 ? (
        <p className="text-center text-gray-400 py-20">Nenhum currículo encontrado.</p>
      ) : (
        <div className="grid gap-4">
          {filtrados.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-semibold text-lg shrink-0">
                  {c.nome.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-900 text-base">{c.nome}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    <Briefcase size={13} /> {c.cargo}
                  </p>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">{c.resumo}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Mail size={12} /> {c.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone size={12} /> {c.telefone}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
