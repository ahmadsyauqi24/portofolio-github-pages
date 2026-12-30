window.addEventListener("DOMContentLoaded", () => {
  // === SEGITIGA ===
  const luasSegitiga = document.getElementById("form-luas");
  const kelilingSegitiga = document.getElementById("form-keliling");

  if (luasSegitiga) {
    luasSegitiga.addEventListener("submit", (e) => {
      e.preventDefault();
      const alas = parseFloat(document.getElementById("alas").value);
      const tinggi = parseFloat(document.getElementById("tinggi").value);
      if (!isNaN(alas) && !isNaN(tinggi)) {
        const hasil = 0.5 * alas * tinggi;
        document.getElementById("output-luas").innerText =
          `L = 1/2 × ${alas} × ${tinggi}\nL = ${hasil}`;
      }
    });
  }

  if (kelilingSegitiga) {
    kelilingSegitiga.addEventListener("submit", (e) => {
      e.preventDefault();
      const a = parseFloat(document.getElementById("sisi-a").value);
      const b = parseFloat(document.getElementById("sisi-b").value);
      const c = parseFloat(document.getElementById("sisi-c").value);
      if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
        const hasil = a + b + c;
        document.getElementById("output-keliling").innerText =
          `K = ${a} + ${b} + ${c}\nK = ${hasil}`;
      }
    });
  }

  // === JAJAR GENJANG ===
  const luasJG = document.getElementById("form-luas-jg");
  const kelilingJG = document.getElementById("form-keliling-jg");

  if (luasJG) {
    luasJG.addEventListener("submit", (e) => {
      e.preventDefault();
      const alas = parseFloat(document.getElementById("jg-alas").value);
      const tinggi = parseFloat(document.getElementById("jg-tinggi").value);
      if (!isNaN(alas) && !isNaN(tinggi)) {
        const hasil = alas * tinggi;
        document.getElementById("output-luas-jg").innerText =
          `L = ${alas} × ${tinggi}\nL = ${hasil}`;
      }
    });
  }

  if (kelilingJG) {
    kelilingJG.addEventListener("submit", (e) => {
      e.preventDefault();
      const a = parseFloat(document.getElementById("jg-a").value);
      const b = parseFloat(document.getElementById("jg-b").value);
      if (!isNaN(a) && !isNaN(b)) {
        const hasil = 2 * (a + b);
        document.getElementById("output-keliling-jg").innerText =
          `K = 2 × (${a} + ${b})\nK = ${hasil}`;
      }
    });
  }
});
