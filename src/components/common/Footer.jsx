import React, { useState, useEffect, useRef } from "react";
import {QRCode} from "react-qr-code";
import { Info, Github, Linkedin, Mail, MessageSquare, Coffee, Heart, X } from "lucide-react";
import { SiWhatsapp } from 'react-icons/si';
import { FaHeart } from "react-icons/fa";
import { GiCoffeeMug } from "react-icons/gi";
import toast from "react-hot-toast";

const Footer = () => {
  const [showHelp, setShowHelp] = useState(false);
  const [showApproval, setShowApproval] = useState(false);

  const mensagem = encodeURIComponent(
    `Olá! Tudo bem?
    
    Estou utilizando o aplicativo e preciso de ajuda.
    
    Poderia me orientar, por gentileza?`
  );

  return (
    <>
      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-white shadow-inner border-t border-gray-200 py-2.5 px-4 z-50">
        <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
          {/* Text section */}
          <div className="hidden sm:block truncate">
            © 2026{" "}
            <span
              onClick={() => setShowHelp(true)}
              className="font-semibold text-gray-800 cursor-pointer hover:text-blue-600 transition"
              title="Como Navegar"
            >
              Ipês Vagas
            </span>{" "}
            · Condomínio{" "}
            <span
              className="text-gray-800 font-medium"
            >
              Parque dos Ipês 2
            </span>
          </div>

          {/* Buttons Section */}
          <div className="flex items-center justify-end gap-2 w-full sm:w-auto">
            <button
              onClick={() => setShowHelp(true)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded-md text-xs sm:text-sm transition"
            >
              <Info size={14} />
              <span>Como usar</span>
            </button>
          </div>
        </div>
      </footer>

      {/* ---------- Support Project Modal ---------- */}
      {showApproval && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-[1999]"
          onClick={() => setShowApproval(false)}
        >
          <div
            className="bg-white rounded-t-2xl sm:rounded-xl w-full sm:w-[420px] max-h-[80vh] overflow-y-auto p-5 sm:p-6 text-gray-700 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
                ☕ Apoiar o Projeto
              </h4>
              <button
                onClick={() => setShowApproval(false)}
                className="text-gray-500 hover:text-gray-700 transition text-sm"
              >
                ✕
              </button>
            </div>

            {/* Mensagem */}
            <div className="text-sm text-gray-600 mb-4 leading-relaxed">
              <p>
                Se esse aplicativo te ajudou de alguma forma, você pode apoiar o projeto pagando um café ☕.
              </p>
              <p className="mt-2">
                Qualquer valor já faz diferença e ajuda a manter melhorias contínuas 🙌
              </p>
            </div>

            {/* QR Code (opcional - substitua depois) */}
            <div className="flex flex-col items-center gap-3 mb-4">
              <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400">
                <QRCode
                  value="00020126580014BR.GOV.BCB.PIX0136ca7c95e2-9ff8-4fcb-b34f-98feeccc58de5204000053039865802BR5925Gabriel Lucrecio da Costa6009SAO PAULO62140510he3bCzjS54630461EF"
                  size={160}
                />
              </div>
              <span className="text-xs text-gray-500">
                Escaneie com seu banco
              </span>
            </div>

            {/* Chave PIX */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm mb-4">
              <p className="text-gray-500 mb-1">Chave PIX:</p>
              <p className="font-medium text-gray-800 break-all">
                00020126580014BR.GOV.BCB.PIX0136ca7c95e2-9ff8-4fcb-b34f-98feeccc58de5204000053039865802BR5925Gabriel Lucrecio da Costa6009SAO PAULO62140510he3bCzjS54630461EF
              </p>
            </div>

            {/* Botões */}
            <div className="flex flex-col gap-2">
              <button
                onClick={async () => {
                  const text = "00020126580014BR.GOV.BCB.PIX0136ca7c95e2-9ff8-4fcb-b34f-98feeccc58de5204000053039865802BR5925Gabriel Lucrecio da Costa6009SAO PAULO62140510he3bCzjS54630461EF";
                
                  try {
                    if (navigator.clipboard && window.isSecureContext) {
                      await navigator.clipboard.writeText(text);
                    } else {
                      const textArea = document.createElement("textarea");
                      textArea.value = text;
                      textArea.style.position = "fixed";
                      textArea.style.left = "-999999px";
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();
                      document.execCommand("copy");
                      textArea.remove();
                    }
                
                    toast.success("Chave PIX copiada!");
                  } catch (err) {
                    toast.error("Não foi possível copiar no seu dispositivo.");
                  }
                }}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2.5 rounded-lg transition"
              >
                Copiar chave PIX
              </button>

              <a id="copy-code" class="copy-button copy-icon db tc no-underline br3 fw6 ttu ttn-ns" data-clipboard-text="00020126580014BR.GOV.BCB.PIX0136ca7c95e2-9ff8-4fcb-b34f-98feeccc58de5204000053039865802BR5925Gabriel Lucrecio da Costa6009SAO PAULO62140510he3bCzjS54630461EF">Copiar código do QR Code</a>

              <button
                onClick={() => setShowApproval(false)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- How to Navigate Modal ---------- */}
      {showHelp && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-[1999]"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="bg-white rounded-t-2xl sm:rounded-xl w-full sm:w-[420px] max-h-[80vh] overflow-y-auto p-5 sm:p-6 text-gray-700 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-gray-800 text-lg">
                Como usar o Ipês Vagas
              </h4>
              <button
                onClick={() => setShowHelp(false)}
                className="text-gray-500 hover:text-gray-700 transition text-sm"
              >
                ✕
              </button>
            </div>

            <ul className="list-disc list-inside space-y-2 text-[14px] leading-relaxed">
              <li>
                <span className="font-medium">Navegue no Mapa:</span> Arraste a tela e controle o zoom para visualizar todas as vagas do condomínio.
              </li>
              <li>
                <span className="font-medium">Status por Cores:</span> Identifique no mapa as vagas que estão{" "}
                <span className="font-semibold text-gray-500">Sem Registro</span>,{" "}
                <span className="font-semibold text-green-500">Disponíveis</span>,{" "}
                <span className="font-semibold text-red-500">Uso Próprio</span> ou{" "}
                <span className="font-semibold text-blue-500">Para Alugar</span>.
              </li>
              <li>
                <span className="font-medium">Use Filtros:</span> Recorra à barra lateral para filtrar rapidamente o status das vagas que você procura.
              </li>
              <li>
                <span className="font-medium">Interaja e Reserve:</span> Clique sobre a vaga desejada no mapa para acionar as opções e gerenciar ocupação ou aluguel.
              </li>
            </ul>

            <div className="mt-4 text-center">
              <button
                onClick={() => setShowHelp(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition w-full sm:w-auto cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
