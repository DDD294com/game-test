/**
 * オセロゲームのロジック
 * 
 * Boardクラス: 盤面の状態管理とオセロのルール（石を置けるか、挟んだ石を裏返すなど）を担当
 * Gameクラス: ゲームの進行、ユーザー入力の処理、UIの更新を担当
 */

// 石の状態を表す定数
const EMPTY = 0;
const BLACK = 1;
const WHITE = -1;

/**
 * 盤面を管理するクラス
 */
class Board {
    /**
     * コンストラクタ
     * 8x8の盤面を初期化します。
     */
    constructor() {
        this.rows = 8;
        this.cols = 8;
        this.board = []; // 2次元配列で盤面を管理
        this.init();
    }

    /**
     * 盤面を初期状態にします。
     * 全て空の状態にし、中央に白黒2枚ずつ配置します。
     */
    init() {
        // 盤面を全て空にする
        for (let y = 0; y < this.rows; y++) {
            this.board[y] = [];
            for (let x = 0; x < this.cols; x++) {
                this.board[y][x] = EMPTY;
            }
        }

        // 初期配置 (中央4マス)
        this.board[3][3] = WHITE;
        this.board[4][4] = WHITE;
        this.board[3][4] = BLACK;
        this.board[4][3] = BLACK;
    }

    /**
     * 指定した位置の石の状態を取得します。
     * @param {number} x - X座標 (0-7)
     * @param {number} y - Y座標 (0-7)
     * @returns {number} EMPTY, BLACK, WHITE のいずれか
     */
    getCell(x, y) {
        if (x < 0 || x >= this.cols || y < 0 || y >= this.rows) {
            return null; // 範囲外
        }
        return this.board[y][x];
    }

    /**
     * 指定した位置に石を配置し、挟んだ石を裏返します。
     * @param {number} x - X座標
     * @param {number} y - Y座標
     * @param {number} color - 置く石の色 (BLACK または WHITE)
     * @returns {boolean} 石を置けた場合は true, 置けなかった場合は false
     */
    putDisc(x, y, color) {
        if (!this.canPutDisc(x, y, color)) {
            return false;
        }

        // 石を置く
        this.board[y][x] = color;

        // 挟んだ石を裏返す
        this.flipDiscs(x, y, color);

        return true;
    }

    /**
     * 指定した位置に石を置けるか判定します。
     * @param {number} x - X座標
     * @param {number} y - Y座標
     * @param {number} color - 置く石の色
     * @returns {boolean} 置ける場合は true
     */
    canPutDisc(x, y, color) {
        // 既に石がある場合は置けない
        if (this.board[y][x] !== EMPTY) {
            return false;
        }

        // 8方向をチェックし、少なくとも1方向で相手の石を挟めるか確認
        const directions = [
            [-1, -1], [0, -1], [1, -1], // 上、右上、右
            [-1, 0], [1, 0],  // 左、右
            [-1, 1], [0, 1], [1, 1]   // 左下、下、右下
        ];

        for (let [dx, dy] of directions) {
            if (this.checkDirection(x, y, dx, dy, color)) {
                return true;
            }
        }

        return false;
    }

    /**
     * 特定の方向に対して、挟める石があるかチェックします。
     * @param {number} x - 開始X座標
     * @param {number} y - 開始Y座標
     * @param {number} dx - X方向の増分 (-1, 0, 1)
     * @param {number} dy - Y方向の増分 (-1, 0, 1)
     * @param {number} color - 自分の石の色
     * @returns {boolean} 挟める場合は true
     */
    checkDirection(x, y, dx, dy, color) {
        let cx = x + dx;
        let cy = y + dy;
        let foundOpponent = false;

        while (cx >= 0 && cx < this.cols && cy >= 0 && cy < this.rows) {
            const cell = this.board[cy][cx];

            if (cell === EMPTY) {
                return false; // 空マスがあれば挟めない
            }

            if (cell === -color) {
                // 相手の石
                foundOpponent = true;
            } else if (cell === color) {
                // 自分の石が見つかった場合、相手の石を挟んでいればOK
                return foundOpponent;
            }

            cx += dx;
            cy += dy;
        }

        return false; // 盤面外に出た
    }

    /**
     * 挟んだ石を実際に裏返します。
     * @param {number} x - 置いた石のX座標
     * @param {number} y - 置いた石のY座標
     * @param {number} color - 置いた石の色
     */
    flipDiscs(x, y, color) {
        const directions = [
            [-1, -1], [0, -1], [1, -1],
            [-1, 0], [1, 0],
            [-1, 1], [0, 1], [1, 1]
        ];

        for (let [dx, dy] of directions) {
            if (this.checkDirection(x, y, dx, dy, color)) {
                let cx = x + dx;
                let cy = y + dy;
                while (this.board[cy][cx] === -color) {
                    this.board[cy][cx] = color; // 裏返す
                    cx += dx;
                    cy += dy;
                }
            }
        }
    }

    /**
     * 盤面上の黒と白の石の数をカウントします。
     * @returns {object} { black: 黒の数, white: 白の数 }
     */
    countDiscs() {
        let black = 0;
        let white = 0;
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                if (this.board[y][x] === BLACK) black++;
                else if (this.board[y][x] === WHITE) white++;
            }
        }
        return { black, white };
    }

    /**
     * 指定した色の石が置ける場所があるか確認します。
     * @param {number} color - 色
     * @returns {boolean} 置ける場所があれば true
     */
    hasValidMove(color) {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                if (this.canPutDisc(x, y, color)) {
                    return true;
                }
            }
        }
        return false;
    }
}

/**
 * ゲームの進行を管理するクラス
 */
class Game {
    /**
     * コンストラクタ
     * Boardクラスのインスタンスを作成し、ゲームの状態を初期化します。
     */
    constructor() {
        this.board = new Board();
        this.currentTurn = BLACK; // 黒から開始
        this.gameOver = false;

        // HTML要素の取得
        this.boardElement = document.getElementById('board');
        this.turnDisplay = document.getElementById('turn-display');
        this.scoreBlack = document.getElementById('score-black');
        this.scoreWhite = document.getElementById('score-white');

        this.start();
    }

    /**
     * ゲームを開始します。
     * 盤面を描画し、イベントリスナーを設定します。
     */
    start() {
        this.updateUI();
    }

    /**
     * 盤面をクリックした時の処理
     * @param {number} x - クリックされたセルのX座標
     * @param {number} y - クリックされたセルのY座標
     */
    handleCellClick(x, y) {
        if (this.gameOver) return;

        // 石を置けるかチェックし、置けたら配置してターン交代
        if (this.board.putDisc(x, y, this.currentTurn)) {
            // まず盤面を更新して石が置かれた状態を見せる
            this.updateUI();

            // 少し遅らせてからターン交代処理を行う
            // これにより、パスのアラートなどが盤面描画後に出るようになる
            setTimeout(() => {
                this.changeTurn();
                this.updateUI();
            }, 10);
        } else {
            // 置けない場所をクリックした場合は何もしない
        }
    }

    /**
     * ターンを交代します。
     * 次のプレイヤーが置ける場所がない場合はパス判定を行います。
     * 両者置く場所がなければゲーム終了とします。
     */
    changeTurn() {
        const nextTurn = -this.currentTurn;

        // 次のプレイヤーが置ける場所があるか？
        if (this.board.hasValidMove(nextTurn)) {
            this.currentTurn = nextTurn;
        } else {
            // 次のプレイヤーが置けない -> パス
            // 現在のプレイヤーも置けるか確認 (連続パスで終了かどうか)
            if (this.board.hasValidMove(this.currentTurn)) {
                alert(`${nextTurn === BLACK ? "黒" : "白"} は置ける場所がないためパスします。`);
                // ターンは変わらない
            } else {
                // 両者置けない -> ゲーム終了
                this.gameOver = true;
                this.checkGameOver();
            }
        }
    }

    /**
     * ゲーム終了時の処理を行います。
     * 勝敗を判定し、メッセージを表示します。
     */
    checkGameOver() {
        if (!this.gameOver) return;

        this.updateUI(); // 最終盤面を描画

        const counts = this.board.countDiscs();
        let message = "ゲーム終了！\n";

        if (counts.black > counts.white) {
            message += "黒の勝ち！";
        } else if (counts.white > counts.black) {
            message += "白の勝ち！";
        } else {
            message += "引き分け！";
        }

        // 少し遅らせてアラートを出す（盤面更新を見るため）
        setTimeout(() => alert(message), 100);
    }

    /**
     * 画面の表示を更新します。
     * 盤面の再描画、スコアの更新、ターン表示の更新を行います。
     */
    updateUI() {
        // 盤面の描画
        this.boardElement.innerHTML = ''; // 一旦クリア

        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const cell = document.createElement('div');
                cell.className = 'cell';

                // クリックイベントの設定
                cell.onclick = () => this.handleCellClick(x, y);

                // 石の描画
                const cellState = this.board.getCell(x, y);
                if (cellState !== EMPTY) {
                    const disc = document.createElement('div');
                    disc.className = `disc ${cellState === BLACK ? 'black' : 'white'}`;
                    cell.appendChild(disc);
                }

                // 置ける場所にハイライトを表示
                if (!this.gameOver && this.board.canPutDisc(x, y, this.currentTurn)) {
                    cell.classList.add('legal');
                }

                this.boardElement.appendChild(cell);
            }
        }

        // スコア更新
        const counts = this.board.countDiscs();
        this.scoreBlack.textContent = `黒: ${counts.black}`;
        this.scoreWhite.textContent = `白: ${counts.white}`;

        // ターン表示更新
        if (!this.gameOver) {
            this.turnDisplay.textContent = `${this.currentTurn === BLACK ? "黒" : "白"} の番です`;
            this.turnDisplay.style.color = this.currentTurn === BLACK ? "black" : "#888";
        } else {
            this.turnDisplay.textContent = "終局";
            this.turnDisplay.style.color = "red";
        }
    }
}

// ページ読み込み完了時にゲームを開始
window.onload = () => {
    new Game();
};
