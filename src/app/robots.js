// robots.txt deste site.
// Crawlers de SEO e de coleta em massa são barrados por inteiro (geravam centenas de milhares
// de requisições sem trazer visitantes); os demais seguem as regras de "*".
// Isto é só um pedido educado: o bloqueio de verdade fica no Firewall da Vercel.
const BAD_BOTS = ["Amazonbot", "SemrushBot", "Reflectionbot", "AhrefsBot", "MJ12bot", "DotBot", "PetalBot", "Bytespider", "DataForSeoBot", "BLEXBot", "GPTBot", "CCBot", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Meta-ExternalAgent", "Google-Extended", "Applebot-Extended", "Diffbot", "ImagesiftBot", "Omgilibot"];

export default function robots() {
  return {
    rules: [
      { userAgent: BAD_BOTS, disallow: "/" },
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  };
}
