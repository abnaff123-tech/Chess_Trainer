# Chess Opening Trainer

A desktop app (Electron) for learning chess openings.

- Learn, Drill and Free play modes, with arrows, hints and spaced-repetition review of weak lines
- Repertoires for the Caro-Kann, Ponziani, Italian, King's Indian, Vienna, Scotch, Scandinavian and an Anti-Scandinavian
- Stockfish 19 engine with evaluation bar and best line (a lite engine is used on low-end computers)
- Opening database display (Lichess masters/players with a free API token, or your own PGN file)
- Game review that rates each move (Brilliant, Great, Best, Excellent, Good, Book, Inaccuracy, Mistake, Miss, Blunder) and can import your recent Chess.com games

## Run from source

Requires Node.js 18 or newer.

    npm install      # also copies the Stockfish files into ./engine
    npm start

## Build the app

    npm run package  # output goes to ./dist

Pushing a tag such as `v1.0.0` runs the GitHub Actions workflow, which builds Windows, macOS and Linux zips and attaches them to a release.

## Notes

- `index.html` contains the whole app (interface, opening lines, bundled chess.js and the piece images).
- Game ratings are an approximation and will not match Chess.com's review exactly.

## Credits and licence

GPL-3.0-or-later (see `LICENSE`).
Stockfish 19 (GPLv3), chess.js (BSD), Cburnett pieces by Colin M.L. Burnett (GPLv2+), opening names from lichess-org/chess-openings (CC0).
