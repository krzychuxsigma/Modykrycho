// =====================================================================
//  LISTA MODÓW
//  Żeby dodać nowy mod:
//   1. Wrzuć plik(i) .jar i ikonę (kwadratowy .png, np. ikona-nowymod.png) do repozytorium.
//      W "icon" wpisz nazwę pliku ikony, np. "ikona-nowymod.png".
//   2. Skopiuj cały blok { ... } jednego moda, wklej go NA GÓRZE listy i zmień dane.
//   3. Pamiętaj o przecinku między blokami.
//  Najnowszy mod daj na samą górę, wtedy dostanie znaczek "Nowość".
//  W "files" wpisz osobny plik dla każdej wersji Minecrafta (najnowsza na górze).
//  fabricApi: true znaczy, że mod potrzebuje Fabric API.
// =====================================================================

window.MODS = [
  {
    "name": "Zbyszek mod",
    "version": "1.1.0",
    "icon": "ikona-zbyszek.png",
    "fabricApi": true,
    "files": [
      {
        "mc": "1.21.11",
        "file": "krycho48zbyszek-1.1.0-mc1.21.11.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.10",
        "file": "krycho48zbyszek-1.1.0-mc1.21.10.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.9",
        "file": "krycho48zbyszek-1.1.0-mc1.21.9.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.8",
        "file": "krycho48zbyszek-1.1.0-mc1.21.8.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.7",
        "file": "krycho48zbyszek-1.1.0-mc1.21.7.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.6",
        "file": "krycho48zbyszek-1.1.0-mc1.21.6.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.5",
        "file": "krycho48zbyszek-1.1.0-mc1.21.5.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.4",
        "file": "krycho48zbyszek-1.1.0-mc1.21.4.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.3",
        "file": "krycho48zbyszek-1.1.0-mc1.21.3.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.2",
        "file": "krycho48zbyszek-1.1.0-mc1.21.2.jar",
        "size": "139 KB"
      },
      {
        "mc": "1.21.1",
        "file": "krycho48zbyszek-1.1.0-mc1.21.1.jar",
        "size": "138 KB"
      },
      {
        "mc": "1.21",
        "file": "krycho48zbyszek-1.1.0-mc1.21.jar",
        "size": "138 KB"
      }
    ],
    "summary": "Zbyszek z wioski z mózgiem AI: pogadasz z nim o wszystkim, a za piwo zrobi, co mu każesz.",
    "features": [
      "Beczka na piwo: woda, 3 kwiaty i 20 sekund czekania",
      "Zbyszek siedzi pod domem w każdej wiosce, dopóki z którymś nie pogadasz",
      "Za piwo wstaje i pomaga: chodzi za tobą, pilnuje, bije moby i robi farmę",
      "Wyprawy po rudy i przedmioty, nawet po elytrę (najpierw zdobywa wszystko po kolei)",
      "Kolejne piwo daje mu siłę, szybkość i szybsze kopanie, a w zbroi, którą mu dasz, chodzi",
      "NOWE: AI jak w Verity. Piszesz na czacie cokolwiek, a Zbyszek odpowiada i sam robi, o co prosisz",
      "NOWE: przynosi każdy przedmiot z survivala, np. przynieś mi 5 diamentów",
      "AI za darmo na twoim kompie (Ollama) albo z internetu (Groq, Gemini). Jest też tryb, w którym sam piszesz za Zbyszka"
    ],
    "note": "Działa tylko w trybie jednoosobowym. Deski robisz z bloku desek w kamieniarce. Ustawienia AI: komenda /zbyszek ai."
  },
  {
    "name": "No Fog",
    "version": "1.2.1",
    "icon": "nofog",
    "fabricApi": false,
    "files": [
      {
        "mc": "1.21.11",
        "file": "nofog-1.2.1-mc1.21.11.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.10",
        "file": "nofog-1.2.1-mc1.21.10.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.9",
        "file": "nofog-1.2.1-mc1.21.9.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.8",
        "file": "nofog-1.2.1-mc1.21.8.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.7",
        "file": "nofog-1.2.1-mc1.21.7.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.6",
        "file": "nofog-1.2.1-mc1.21.6.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.5",
        "file": "nofog-1.2.1-mc1.21.5.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.4",
        "file": "nofog-1.2.1-mc1.21.4.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.3",
        "file": "nofog-1.2.1-mc1.21.3.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.2",
        "file": "nofog-1.2.1-mc1.21.2.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21.1",
        "file": "nofog-1.2.1-mc1.21.1.jar",
        "size": "16 KB"
      },
      {
        "mc": "1.21",
        "file": "nofog-1.2.1-mc1.21.jar",
        "size": "16 KB"
      }
    ],
    "summary": "Usuwa mgłę, żeby widzieć wszystko aż do końca render distance.",
    "features": [
      "Bez mgły w Netherze i w Endzie",
      "Czysty widok pod wodą i w lawie",
      "Blindness i darkness nie zasłaniają świata",
      "Bez mgły od deszczu i przy bossach",
      "Działa z Sodium i Iris"
    ],
    "note": "Wyłącza blindness i darkness, więc na serwerach może to być traktowane jak cheat. Najlepiej grać z nim w singlu."
  },
  {
    "name": "Armor HUD",
    "version": "1.1.0",
    "icon": "armorhud",
    "fabricApi": true,
    "files": [
      {
        "mc": "1.21.11",
        "file": "krycho48armorhud-1.1.0-mc1.21.11.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.10",
        "file": "krycho48armorhud-1.1.0-mc1.21.10.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.9",
        "file": "krycho48armorhud-1.1.0-mc1.21.9.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.8",
        "file": "krycho48armorhud-1.1.0-mc1.21.8.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.7",
        "file": "krycho48armorhud-1.1.0-mc1.21.7.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.6",
        "file": "krycho48armorhud-1.1.0-mc1.21.6.jar",
        "size": "32 KB"
      },
      {
        "mc": "1.21.5",
        "file": "krycho48armorhud-1.1.0-mc1.21.5.jar",
        "size": "27 KB"
      },
      {
        "mc": "1.21.4",
        "file": "krycho48armorhud-1.1.0-mc1.21.4.jar",
        "size": "27 KB"
      },
      {
        "mc": "1.21.3",
        "file": "krycho48armorhud-1.1.0-mc1.21.3.jar",
        "size": "27 KB"
      },
      {
        "mc": "1.21.2",
        "file": "krycho48armorhud-1.1.0-mc1.21.2.jar",
        "size": "27 KB"
      },
      {
        "mc": "1.21.1",
        "file": "krycho48armorhud-1.1.0-mc1.21.1.jar",
        "size": "27 KB"
      },
      {
        "mc": "1.21",
        "file": "krycho48armorhud-1.1.0-mc1.21.jar",
        "size": "27 KB"
      }
    ],
    "summary": "Zbroja obok paska ekwipunku z procentem wytrzymałości i ostrzeżeniem dźwiękowym.",
    "features": [
      "Procent wytrzymałości każdej części zbroi",
      "Nowość: sam ustawiasz, od ilu procent zbroja ma pikać (1–50%)",
      "Regulowana głośność, test dźwięku i szybkie wyciszanie klawiszem M",
      "Liczniki PvP: bloki, totemy, złote i zaklęte jabłka, strzały, mikstury i butelki z expem",
      "Menu ustawień pod klawiszem J"
    ],
    "note": ""
  },
  {
    "name": "Trening PvP",
    "version": "1.0.0",
    "icon": "trening",
    "fabricApi": true,
    "files": [
      {
        "mc": "1.21.11",
        "file": "krycho48trening-1.0.0-mc1.21.11.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.10",
        "file": "krycho48trening-1.0.0-mc1.21.10.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.9",
        "file": "krycho48trening-1.0.0-mc1.21.9.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.8",
        "file": "krycho48trening-1.0.0-mc1.21.8.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.7",
        "file": "krycho48trening-1.0.0-mc1.21.7.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.6",
        "file": "krycho48trening-1.0.0-mc1.21.6.jar",
        "size": "128 KB"
      },
      {
        "mc": "1.21.5",
        "file": "krycho48trening-1.0.0-mc1.21.5.jar",
        "size": "112 KB"
      },
      {
        "mc": "1.21.4",
        "file": "krycho48trening-1.0.0-mc1.21.4.jar",
        "size": "112 KB"
      },
      {
        "mc": "1.21.3",
        "file": "krycho48trening-1.0.0-mc1.21.3.jar",
        "size": "114 KB"
      },
      {
        "mc": "1.21.2",
        "file": "krycho48trening-1.0.0-mc1.21.2.jar",
        "size": "114 KB"
      },
      {
        "mc": "1.21.1",
        "file": "krycho48trening-1.0.0-mc1.21.1.jar",
        "size": "112 KB"
      },
      {
        "mc": "1.21",
        "file": "krycho48trening-1.0.0-mc1.21.jar",
        "size": "112 KB"
      }
    ],
    "summary": "Trening PvP w singlu: walki z botami, 6 trybów i lekcje ze zwolnionym czasem.",
    "features": [
      "Tryby: Crystal PvP, Sword, Axe, UHC, Mace i Pot",
      "Boty od Manekina do Legendy, 6 poziomów trudności",
      "Lekcje: kryształy, krytyki, tempo ciosów, tarcza i siekiera, łuk, mikstury, TNT",
      "Zwolnione tempo gry i podpowiedzi przy nauce",
      "Osobny, pusty świat z areną, więc twoje światy są bezpieczne"
    ],
    "note": ""
  },
  {
    "name": "Nagrywanie",
    "version": "1.0.0",
    "icon": "nagrywanie",
    "fabricApi": true,
    "files": [
      {
        "mc": "1.21.11",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.11.jar",
        "size": "136 KB"
      },
      {
        "mc": "1.21.10",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.10.jar",
        "size": "136 KB"
      },
      {
        "mc": "1.21.9",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.9.jar",
        "size": "136 KB"
      },
      {
        "mc": "1.21.8",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.8.jar",
        "size": "135 KB"
      },
      {
        "mc": "1.21.7",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.7.jar",
        "size": "135 KB"
      },
      {
        "mc": "1.21.6",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.6.jar",
        "size": "135 KB"
      },
      {
        "mc": "1.21.5",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.5.jar",
        "size": "129 KB"
      },
      {
        "mc": "1.21.4",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.4.jar",
        "size": "129 KB"
      },
      {
        "mc": "1.21.3",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.3.jar",
        "size": "129 KB"
      },
      {
        "mc": "1.21.2",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.2.jar",
        "size": "129 KB"
      },
      {
        "mc": "1.21.1",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.1.jar",
        "size": "129 KB"
      },
      {
        "mc": "1.21",
        "file": "krycho48nagrywaniemod-1.0.0-mc1.21.jar",
        "size": "129 KB"
      }
    ],
    "summary": "Nagrywa rozgrywkę i pozwala ją potem obejrzeć z każdej strony.",
    "features": [
      "R włącza i wyłącza nagrywanie, K otwiera menu nagrań",
      "Latająca kamera albo widok z oczu dowolnego nagranego gracza",
      "Chodzenie po nagraniu jako nowa postać",
      "Podgląd ekwipunku oraz skrzyń i pieców z nagrania",
      "Pauza, przewijanie i prędkość od 0.1x do 8x"
    ],
    "note": "Na niektórych serwerach mody do nagrywania są zabronione, więc przed nagrywaniem sprawdź regulamin."
  }
];
