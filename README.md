# J.A.R.V.I.S Android Core

Starter projektu Android Studio dla J.A.R.V.I.S AI Core.

## Wymagania
- Android Studio (wersja obsługująca Android Gradle Plugin 8.7.3)
- JDK 17
- Android SDK 35
- Urządzenie/emulator z Androidem 8.0 (API 26) lub nowszym

## Uruchomienie
1. Rozpakuj archiwum.
2. W Android Studio wybierz **Open** i wskaż folder `JarvisAndroid`.
3. Poczekaj na synchronizację Gradle.
4. Uruchom aplikację na emulatorze lub telefonie.

## Zaimplementowane elementy
- Ekran statusu J.A.R.V.I.S.
- Konsola komend.
- Command Router.
- Lokalna baza SQLite.
- Dodawanie, listowanie, kończenie i usuwanie zadań.

## Komendy
- `/help`
- `/status`
- `/task add <nazwa>`
- `/task list`
- `/task complete <id>`
- `/task delete <id>`
- `/tsm`
- `/db` (placeholder)

## Ważne ograniczenia wersji 0.1.0
To lokalny prototyp. Nie zawiera jeszcze integracji z ChatGPT/API, synchronizacji w chmurze,
automatycznego działania po zamknięciu aplikacji, pełnego systemu ustawień ani potwierdzania
usuwania. Usuwanie zadań w tym prototypie jest natychmiastowe. Przed użyciem na ważnych danych
należy dodać mechanizm potwierdzeń i kopii zapasowych.
