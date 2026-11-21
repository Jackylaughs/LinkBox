// タグの作成、タグ別、リンクコピーボタン、消去ボタン、追加ボタン

// メモを押したらリンクをコピーする

const memoItems = document.querySelectorAll(".item_container"); // メモコンテナを取得

memoItems.forEach(memoItem => {
    memoItem.addEventListener("click", () => {
        memoItems.forEach(memoItem => {
            memoItem.classList.remove("copied");
        });

        memoItem.classList.add("copied");
    });
});