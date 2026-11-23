// タグの作成、タグ別ページ、リンクコピーボタン、アーカイブ機能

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

let currentMemoData; // 編集中のメモのdata属性を記憶する変数
let currentMemoItem; // 編集中のメモの要素を入れる変数

let longpressTimer; // タイマーを入れる関数

function startTimer(mousedownItem) { // 長押しをはかる関数
    longpressTimer = setTimeout(longplessed, 600); // 0.6秒長押ししたら関数を実行する
    currentMemoData = mousedownItem.currentTarget.dataset.link; // 選択したメモのデータを変数に格納
    currentMemoItem = mousedownItem.currentTarget; // 選択したメモの要素を格納
}

function clearTimer() { // 画面を出す関数をキャンセルする関数
    clearTimeout(longpressTimer);
}

function longplessed() { // 画面を出すためのclassをつける関数
    memoEditor.classList.add("active");
    console.log(currentMemoData + "を編集中");
}

function contextmenuCancel(event) { // 長押しでメニューが出るのをキャンセルする関数
    event.preventDefault();
}

function errorFinder(touchEvent) { // 不具合検知用
    document.body.prepend(touchEvent.type);
}

memoItems.forEach(memoItem => {
    // memoItem.addEventListener("mousedown", startTimer);
    memoItem.addEventListener("touchstart", startTimer); // 押し始めたらタイマーをセットする

    // memoItem.addEventListener("mouseup", clearTimer);
    memoItem.addEventListener("touchend", clearTimer); // 長押しを解除したらキャンセルする

    // memoItem.addEventListener("mousemove", clearTimer);
    memoItem.addEventListener("touchmove", clearTimer); // マウスを動かしてもキャンセルする

    memoItem.addEventListener("contextmenu", contextmenuCancel); // 長押しでメニューが出るのをキャンセルする
});

// マウスイベントとタッチイベントを両方使うとタッチ操作で上手く動作しない。PCでも使う場合それ用の処理を書く



// ボタンを押したら編集画面を閉じる

const editorCloseButton = document.querySelectorAll(".edit_button"); // 閉じるボタンどっちも
const editorCanselButton = document.querySelector("#edit_cancel_button"); // キャンセルボタン
const editorSaveButton = document.querySelector("#edit_save_button"); // 保存ボタン

editorCloseButton.forEach(closeButton => {
    closeButton.addEventListener("click", (clickedButton) => { // 閉じるボタン押したら閉じる
        memoEditor.classList.remove("active");

        if (clickedButton.currentTarget === editorSaveButton) { // もし押したボタンが保存だったら保存する時の制御をここにいれる
            console.log("保存して閉じました");
        } else {
            console.log("保存せずに閉じました");
        }
    });
});

// inputにクリップボードのテキストを自動貼り付け

const urlInput = document.querySelector("#edit_input_url"); // urlのtextarea

urlInput.addEventListener("click", async () => {
    if (!urlInput.value) { // もしtextareaが空なら
        urlInput.value = await navigator.clipboard.readText(); // クリップボードから貼り付け
        console.log("URL [" + urlInput.value + "] を貼り付けました");
    }
});