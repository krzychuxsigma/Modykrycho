// =====================================================================
//  LISTA MODÓW
//  Żeby dodać nowy mod:
//   1. Wrzuć plik(i) .jar i ikonę (kwadratowy .png, np. ikona-nowymod.png) do repozytorium.
//      W "icon" wpisz nazwę pliku ikony, np. "ikona-nowymod.png".
//   2. Skopiuj cały blok { ... } jednego moda, wklej go NA GÓRZE listy i zmień dane.
//   3. Pamiętaj o przecinku między blokami.
//  Najnowszy mod daj na samą górę, wtedy dostanie znaczek "Nowość".
//  W "files" wpisz osobny plik dla każdej wersji Minecrafta.
//  fabricApi: true znaczy, że mod potrzebuje Fabric API.
// =====================================================================

window.MODS = [
  {
    name: "No Fog",
    version: "1.2.1",
    icon: "nofog",
    fabricApi: false,
    files: [
      { mc: "1.21.8", file: "nofog-1.2.1-mc1.21.8.jar", size: "16 KB" }
    ],
    summary: "Usuwa mgłę, żeby widzieć wszystko aż do końca render distance.",
    features: [
      "Bez mgły w Netherze i w Endzie",
      "Czysty widok pod wodą i w lawie",
      "Blindness i darkness nie zasłaniają świata",
      "Bez mgły od deszczu i przy bossach",
      "Działa z Sodium i Iris"
    ],
    note: "Wyłącza blindness i darkness, więc na serwerach może to być traktowane jak cheat. Najlepiej grać z nim w singlu."
  },
  {
    name: "Trening PvP",
    version: "3.1",
    icon: "trening",
    fabricApi: true,
    files: [
      { mc: "1.21.8", file: "krycho48trening-1.21.8.jar", size: "119 KB" }
    ],
    summary: "Trening PvP w singlu: walki z botami, 6 trybów i lekcje ze zwolnionym czasem.",
    features: [
      "Tryby: Crystal PvP, Sword, Axe, UHC, Mace i Pot",
      "Boty od Manekina do Legendy, 6 poziomów trudności",
      "Lekcje: kryształy, krytyki, tempo ciosów, tarcza i siekiera, łuk, mikstury, TNT",
      "Zwolnione tempo gry i podpowiedzi przy nauce",
      "Osobny, pusty świat z areną, więc twoje światy są bezpieczne"
    ],
    note: ""
  },
  {
    name: "Armor HUD",
    version: "1.0.0",
    icon: "armorhud",
    fabricApi: true,
    files: [
      { mc: "1.21.11", file: "krycho48armorhud-1.0.0-mc1.21.11.jar", size: "27 KB" },
      { mc: "1.21.10", file: "krycho48armorhud-1.0.0-mc1.21.10.jar", size: "27 KB" },
      { mc: "1.21.9", file: "krycho48armorhud-1.0.0-mc1.21.9.jar", size: "27 KB" },
      { mc: "1.21.8", file: "krycho48armorhud-1.0.0-mc1.21.8.jar", size: "27 KB" }
    ],
    summary: "Zbroja obok paska ekwipunku z procentem wytrzymałości i ostrzeżeniem dźwiękowym.",
    features: [
      "Procent wytrzymałości każdej części zbroi",
      "Głośny sygnał, gdy zbroja spadnie do 10%",
      "Regulowana głośność, test dźwięku i szybkie wyciszanie klawiszem",
      "Liczniki PvP: złote jabłka, zaklęte jabłka i butelki z expem",
      "Menu, w którym wybierasz, co ma być widać"
    ],
    note: ""
  },
  {
    name: "Nagrywanie",
    version: "1.0.0",
    icon: "nagrywanie",
    fabricApi: true,
    files: [
      { mc: "1.21.11", file: "krycho48nagrywaniemod-1.21.11.jar", size: "128 KB" },
      { mc: "1.21.10", file: "krycho48nagrywaniemod-1.21.10.jar", size: "128 KB" },
      { mc: "1.21.9", file: "krycho48nagrywaniemod-1.21.9.jar", size: "128 KB" },
      { mc: "1.21.8", file: "krycho48nagrywaniemod-1.21.8.jar", size: "128 KB" }
    ],
    summary: "Nagrywa rozgrywkę i pozwala ją potem obejrzeć z każdej strony.",
    features: [
      "R włącza i wyłącza nagrywanie, K otwiera menu nagrań",
      "Latająca kamera albo widok z oczu dowolnego nagranego gracza",
      "Chodzenie po nagraniu jako nowa postać",
      "Podgląd ekwipunku oraz skrzyń i pieców z nagrania",
      "Pauza, przewijanie i prędkość od 0.1x do 8x"
    ],
    note: "Na niektórych serwerach mody do nagrywania są zabronione, więc przed nagrywaniem sprawdź regulamin."
  }
];
