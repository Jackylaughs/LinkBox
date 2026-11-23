// タグの作成、タグ別、リンクコピーボタン、消去ボタン、追加ボタン、アーカイブ機能

// メモを押したらリンクをコピーする

const memoItems = document.querySelectorAll(".item_container"); // メモコンテナを取得

memoItems.forEach(memoItem => {
    memoItem.addEventListener("click", () => {
        memoItems.forEach(memoItem => {
            memoItem.classList.remove("copied"); // 一旦全てのメモから青枠を外す
        });

        memoItem.classList.add("copied"); // コピーしたメモだけ青枠を付ける
    });
});

// メモを長押ししたら編集画面を出す

const memoEditor = document.querySelector(".memo_edit_container");

let currentMemoItem; // 編集中のメモを記憶する変数

memoItems.forEach(memoItem => {
    memoItem.addEventListener("mousedown", mousedown);
    memoItem.addEventListener("touchstart", mousedown);

    memoItem.addEventListener("mouseup", mouseup);
    memoItem.addEventListener("touchend", mouseup);
});

let longpressTimer; // タイマーを入れる関数

function mousedown(mousedownItem) {
    longpressTimer = setTimeout(longplessed, 600); // 0.6秒長押ししたら関数を実行する
    currentMemoItem = mousedownItem.currentTarget.dataset.link; // 選択したメモのデータを変数に格納
}

function mouseup() {
    clearTimeout(longpressTimer); // 長押しを離したら関数実行をキャンセルする
}

function longplessed() {
    memoEditor.classList.add("active"); // 画面を出すためのclassをつける関数
    console.log(currentMemoItem + "を編集中");
}

// ボタンを押したら編集画面を閉じる

const editorCloseButton = document.querySelectorAll(".edit_button");
const editorCanselButton = document.querySelector("#edit_cancel_button");
const editorSaveButton = document.querySelector("#edit_save_button");

editorCloseButton.forEach(closeButton => {
    closeButton.addEventListener("click", (clickedButton) => {
        memoEditor.classList.remove("active");

        if (clickedButton.currentTarget === editorSaveButton) { // もし押したボタンが保存だったら保存する時の制御をここにいれる
            console.log("保存して閉じました");
        } else {
            console.log("保存せずに閉じました");
        }
    });
});

// 長押し完了したかどうかの変数を作る？