// 要素取得一覧

const hamburgerButton = document.querySelector(".menu_open_button"); // ヘッダーのハンバーガーボタン
const menuContainer = document.querySelector(".menu_container"); // メニュー画面

const memoContainer = document.querySelector(".memo_container"); // メモエリア全体
const memoItems = document.querySelectorAll(".item_container"); // メモを1件ずつ取得
const defaultPage = document.querySelector(".memo_page_default"); // メモエリアの中の一覧のページ
const memoTagPage = document.querySelectorAll(".memo_page"); // メモエリアの中のタグ別ページ
const memoTitle = document.querySelector(".page_title"); // メモ画面のタイトル

const memoEditor = document.querySelector(".memo_edit_container"); // メモ編集画面全体
const editAreaTitle = document.querySelector(".edit_area_title"); // 編集画面のタイトル

const editorCloseButton = document.querySelectorAll(".edit_button"); // キャンセルボタンと保存ボタンどっちも
const editorCanselButton = document.querySelector("#edit_cancel_button"); // キャンセルボタン
const editorSaveButton = document.querySelector("#edit_save_button"); // 保存ボタン

const urlInput = document.querySelector("#edit_input_url"); // 編集画面のurlを入れるtextarea
const descInput = document.querySelector("#edit_input_desc"); // 編集画面の説明を入れるtextarea
const tagArea = document.querySelector(".edit_tag_container"); // 編集画面のタグコンテナ
const tagButtons = document.querySelectorAll(".tag_select_button"); // タグ1個ずつ

const tagContainer = document.querySelector(".tag_add_container"); // タグ追加エリア
const tagAddbutton = document.querySelector(".tag_add_button"); // タグ追加ボタン
const tagAddInput = document.querySelector("#tag_add_input"); // タグ名を入れるinput

const deleteButton = document.querySelector("#edit_delete_button"); // 削除ボタン
const deleteArea = document.querySelector(".delete_confirm_container"); // 削除確認エリア
const deleteYesButton = document.querySelector("#delete_yes_button"); // 本当に削除するボタン
const deleteNoButton = document.querySelector("#delete_no_button"); // 削除キャンセルボタン

const addButton = document.querySelector(".memo_add_button"); // メモ追加ボタン

const toastArea = document.querySelector(".toast_container"); // 通知エリア



// ハンバーガーボタンを押したらメニュー画面を表示する

let isMenuOpen = false; // 開いているかどうかを入れる変数

hamburgerButton.addEventListener("click", () => {
    if (isMenuOpen) {
        isMenuOpen = false;
        menuContainer.classList.remove("active"); // 開いていた時に押したら閉じる
    } else {
        isMenuOpen = true;
        menuContainer.classList.add("active"); // 閉じていたら開く
    }
});




// 通知エリアに文字を入れて表示する

function toaster(toastText) { // 通知を表示する関数
    toastArea.textContent = toastText; // テキストを変数にする

    toastArea.classList.remove("active"); // 先に一度消す
    void toastArea.offsetWidth;
    toastArea.classList.add("active"); // 画面に表示する

    toastArea.addEventListener("animationend", () => {
        toastArea.classList.remove("active"); // アニメーションが終わったら消す
    });
}


// メモを押したらリンクをコピーする関数

async function copyLink(event) {
    const allItem = document.querySelectorAll(".item_container");
    const currentItem = event.currentTarget;

    allItem.forEach(memoItem => {
        memoItem.classList.remove("copied"); // 一旦全てのメモから青枠を外す
    });

    currentItem.classList.add("copied"); // コピーしたメモだけ青枠を付ける

    await navigator.clipboard.writeText(currentItem.dataset.link); // クリップボードに貼り付ける

    toaster("コピーしました。");
};



// メモを長押ししたら編集画面を出す関数

let currentMemoData; // 編集中のメモのdata属性を記憶する変数
let currentMemoItem; // 編集中のメモの要素を入れる変数
let editorMode; // 編集か新規かを入れる変数

let editingMemoData; // 編集中のメモのlocalStorageから取ってきたデータ

let longpressTimer; // タイマーを入れる関数

function startTimer(mousedownItem) { // 長押しをはかる関数
    longpressTimer = setTimeout(openEditor, 600); // 0.6秒長押ししたら関数を実行する
    currentMemoData = mousedownItem.currentTarget.dataset.link; // 選択したメモのデータを変数に格納
    currentMemoItem = mousedownItem.currentTarget; // 選択したメモの要素を格納
}

function clearTimer() { // 画面を出す関数をキャンセルする関数
    clearTimeout(longpressTimer);
}

function openEditor() { // 画面を出すためのclassをつける関数
    memoEditor.classList.add("active");

    editAreaTitle.textContent = "メモを編集する"; // 画面のタイトルを変える
    editorSaveButton.textContent = "保存" // 保存ボタン
    editorMode = "編集"; // 編集画面

    deleteButton.classList.remove("hidden"); // 削除ボタンを出す

    const memos = JSON.parse(localStorage.getItem("LinkBox_items")) || []; // localStorageから文字列を取ってきて配列に戻す

    editingMemoData = memos.find((memo) => String(memo.id) === String(currentMemoItem.dataset.id)) // idが一致するメモを探す
    if (!editingMemoData) return; // なければ文字を入れない

    urlInput.value = editingMemoData.url; // localStorageから取ってきたリンクのテキスト
    descInput.value = editingMemoData.desc; //概要のテキスト 

    const tagButtons = document.querySelectorAll(".tag_select_button"); // タグ1個ずつ

    editingMemoData.tags.forEach(tag => {
        tagButtons.forEach(button => {
            if (tag === button.textContent) {
                button.classList.add("selected"); // メモについているタグの色を変える
            }
        });
    });
}

function contextmenuCancel(event) { // 長押しでメニューが出るのをキャンセルする関数
    event.preventDefault();
}

function errorFinder(touchEvent) { // 不具合検知用
    document.body.prepend(touchEvent.type);
}

function openEditors(element) { // メモコンテナにつけるイベントリスナーをまとめる
    element.addEventListener("click", copyLink); // 短押ししたらURLをコピーする
    element.addEventListener("touchstart", startTimer); // 押し始めたらタイマーをセットする
    element.addEventListener("touchend", clearTimer); // 長押しを解除したらキャンセルする
    element.addEventListener("touchmove", clearTimer); // 指を動かしてもキャンセルする
    element.addEventListener("contextmenu", contextmenuCancel); // 長押しでメニューが出るのをキャンセルする
}

// マウスイベントとタッチイベントを両方使うとタッチ操作で上手く動作しない。PCでも使う場合それ用の処理を書く（mousedownとか）



// ボタンを押したら編集画面を閉じる

let selectedTags; // 選択したタグを入れる変数

editorCanselButton.addEventListener("click", () => { // 戻るボタン押したら閉じる
    memoEditor.classList.remove("active");

    urlInput.value = ""; // inputの中身をクリア
    descInput.value = "";

    editorSaveButton.classList.remove("changed"); // 保存ボタンの色を消す

    const tagButtons = document.querySelectorAll(".tag_select_button"); // タグ1個ずつ

    tagButtons.forEach(tagButton => {
        tagButton.classList.remove("selected"); // タグの選択を消す
    });

    tagContainer.classList.remove("active"); // タグ追加inputの大きさを戻す
    tagAddInput.value = "";
    tagAddbutton.classList.remove("filled"); // 追加ボタンの色を消す

    console.log("保存せずに閉じました");
});



// inputにクリップボードのテキストを自動貼り付けする関数

let isUrlFill = "false"; // URLのinputの入力がされているかどうか
let isDescFill = "false"; // 概要の入力

urlInput.addEventListener("click", async () => {
    if (!urlInput.value) { // もしtextareaが空なら
        urlInput.value = await navigator.clipboard.readText(); // クリップボードから貼り付け

        isUrlFill = "true"; // inputに入力された
        buttonColor(); // 保存ボタンの色を変える関数
        console.log("URL [" + urlInput.value + "] を貼り付けました");
    }
});



// 追加するボタンを押したら編集画面を出す関数

addButton.addEventListener("click", () => {
    memoEditor.classList.add("active");
    deleteButton.classList.add("hidden"); // 削除ボタンを隠す

    const oldTagButtons = document.querySelectorAll(".tag_select_button"); // タグを全て取得
    oldTagButtons.forEach(tagButton => {
        tagButton.classList.remove("selected"); // タグのハイライトを消す
    });

    editAreaTitle.textContent = "メモを追加する"; // 画面のタイトルを変える
    editorSaveButton.textContent = "追加"
    editorMode = "追加";
});



// 追加ボタンを押したら要素を作る、保存ボタンを押したら保存する

let urlText; // inputの中身を入れる変数
let descText;
let newItemId;

editorSaveButton.addEventListener("click", () => {
    if (urlInput.value === "") {
        console.log("URLが入力されていません");

        toaster("URLが入力されていません。");
        return;
    } else if (descInput.value === "") {
        console.log("概要が入力されていません");

        toaster("概要が入力されていません。");
        return;
    }

    urlText = urlInput.value; // inputの中身を変数に保存
    descText = descInput.value;

    if (editorMode === "追加") {
        urlInput.value = ""; // inputの中身をクリア
        descInput.value = "";

        newItemId = Date.now(); // idを作る

        const createSection = document.createElement("section"); // メモ1件のsectionを作る
        createSection.classList.add("item_container");
        createSection.dataset.link = urlText; // dataにurlを入れる
        createSection.dataset.id = newItemId; // dataにidを入れる

        const createDiv = document.createElement("div"); // メモの説明を作る
        createDiv.classList.add("item_desc");
        createDiv.textContent = descText; // 入力した内容をdivに入れる

        const createDiv2 = document.createElement("div"); // タグコンテナを作る
        createDiv2.classList.add("item_tag_wrap");

        selectedTags = document.querySelectorAll(".tag_select_button.selected"); // 選択したタグをすべて取得

        selectedTags.forEach(tag => {
            const createTag = document.createElement("div"); // タグを作る
            createTag.classList.add("item_tag");
            createTag.textContent = tag.textContent;
            createDiv2.appendChild(createTag);
        });

        createSection.appendChild(createDiv); // sectionの中に説明を入れる
        createSection.appendChild(createDiv2); // sectionの中にタグコンテナを入れる
        memoTitle.after(createSection); // 一覧ページにメモを挿入する

        openEditors(createSection); // メモ1件につけているイベントリスナーをつける

        const tagButtons = document.querySelectorAll(".tag_select_button"); // タグ1個ずつ

        tagButtons.forEach(tagButton => {
            tagButton.classList.remove("selected"); // タグのハイライトを消す
        });

        tagContainer.classList.remove("active"); // タグ追加inputの大きさを戻す
        tagAddbutton.classList.remove("filled"); // 追加ボタンの色を消す

        saveButtonFunc(); // localStorageに保存する

        toaster("メモを追加しました。");
    } else if (editorMode === "編集") { // 編集モードはここ ----------------------------------------------------------
        if (isChanged) {
            urlInput.value = ""; // inputの中身をクリア
            descInput.value = "";

            currentMemoItem.dataset.url = urlText; // メモのurlを書き換える

            const editedMemodesc = currentMemoItem.querySelector(".item_desc"); // メモの概要を取得して書き換える
            editedMemodesc.textContent = descText;

            const editedMemoTags = currentMemoItem.querySelector(".item_tag_wrap"); // メモのタグを取得して中身を空にする
            editedMemoTags.innerHTML = "";

            selectedTags = document.querySelectorAll(".tag_select_button.selected"); // 選択したタグをすべて取得
            let selectedTagsContainer = []; // localStorageに保存するためのタグの配列を入れる

            selectedTags.forEach(tag => {
                const createTag = document.createElement("div"); // タグを作る
                createTag.classList.add("item_tag");
                createTag.textContent = tag.textContent;
                editedMemoTags.appendChild(createTag);
                selectedTagsContainer.push(tag.textContent); // 配列に選択したタグを追加する
                tag.classList.remove("selected");
            });

            changedMemoSave(currentMemoItem.dataset.id, urlText, descText, selectedTagsContainer); // 変更した内容をlocalStorageに保存

            tagPageCreator(); // タグページを更新する

            toaster("メモを変更しました。");
        } else {
            toaster("内容が変更されていません。");
            return;
        }
    }

    memoEditor.classList.remove("active");
    editorSaveButton.classList.remove("changed");
    isChanged = false;
});



// URLと概要が入力されていたらボタンの色を変える

function buttonColor() {
    if (urlInput.value === "") {
        isUrlFill = "false";
    } else {
        isUrlFill = "true";
    }

    if (descInput.value === "") {
        isDescFill = "false";
    } else {
        isDescFill = "true";
    }

    if (isUrlFill === "true" && isDescFill === "true") {
        editorSaveButton.classList.add("changed");
    } else {
        editorSaveButton.classList.remove("changed");
    }
}

urlInput.addEventListener("input", buttonColor);
descInput.addEventListener("input", buttonColor);



// タグを選択したら色をつける

tagButtons.forEach(tagButton => {
    tagButton.addEventListener("click", tagButtonColor);
});

function tagButtonColor(tag) {
    tag.currentTarget.classList.toggle("selected");
}



// タグ追加ボタン

tagAddbutton.addEventListener("click", () => { // 追加ボタンを押したらinputを開く
    tagContainer.classList.add("active");
});

tagAddInput.addEventListener("input", () => {
    if (tagAddInput.value) {
        tagAddbutton.classList.add("filled"); // 文字が入ったら色をつける
    } else {
        tagAddbutton.classList.remove("filled"); // 文字が入ってなかったら色を消す
    }
});



// メモ削除ボタンを押したら確認画面を出す

deleteButton.addEventListener("click", () => {
    deleteArea.classList.add("active"); // 確認画面を出す
});



// 本当に削除する、しない

deleteYesButton.addEventListener("click", () => { // 本当に消すボタン
    deleteArea.classList.remove("active"); // 確認画面と編集画面を消す
    memoEditor.classList.remove("active");

    toaster(`${editingMemoData.desc}を削除しました。`);
    deletedMemoSave(currentMemoItem.dataset.id); // 選択したメモと同じidのデータを消す関数
    currentMemoItem.remove(); // HTMLからも消す
    
    urlInput.value = ""; // inputの中身を空にする
    descInput.value = "";

    const tagButtons = document.querySelectorAll(".tag_select_button"); // タグを全て取得
    tagButtons.forEach(tagButton => {
        tagButton.classList.remove("selected"); // タグのハイライトを消す
    });
});

deleteNoButton.addEventListener("click", () => { // キャンセルボタン
    deleteArea.classList.remove("active"); // 画面を消す
});



// ページを開いた時localStorageからメモを読み込んでHTMLの要素を作る

const memoData = localStorage.getItem("LinkBox_items"); // localStorageからデータ（文字列）を読み込む
let loadedMemoData; // データを配列に戻したもの

if (memoData) {
    loadedMemoData = JSON.parse(memoData); // 文字列を配列に戻す
} else {
    loadedMemoData = []; // 配列がなければ作る
}

loadedMemoData.forEach(item => {
    const createSection = document.createElement("section"); // メモ1件のsectionを作る
    createSection.classList.add("item_container");
    createSection.dataset.link = item.url; // dataにurlを入れる
    createSection.dataset.id = item.id; // dataにidを入れる

    const createDiv = document.createElement("div"); // メモの説明を作る
    createDiv.classList.add("item_desc");
    createDiv.textContent = item.desc; // 入力した内容をdivに入れる

    const createDiv2 = document.createElement("div"); // タグのコンテナを作る
    createDiv2.classList.add("item_tag_wrap");

    item.tags.forEach(tag => {
        const tagDiv = document.createElement("div"); // タグを作る
        tagDiv.classList.add("item_tag");
        tagDiv.textContent = tag; // タグの文字を入れる
        createDiv2.appendChild(tagDiv); //タグコンテナにタグを入れる
    });

    createSection.appendChild(createDiv); // sectionの中に説明を入れる
    createSection.appendChild(createDiv2);
    memoTitle.after(createSection); // 一覧ページにメモを挿入する

    openEditors(createSection); // メモ1件につけているイベントリスナーをつける
});



// ページを開いた時localStorageからタグを読み込んでHTMLの要素を作る

const tagData = localStorage.getItem("LinkBox_tags"); // localStorageからデータ（文字列）を読み込む
let loadedTagData;

if (tagData) {
    loadedTagData = JSON.parse(tagData); // 文字列を配列に戻す
} else {
    loadedTagData = []; // 空なら配列を作る
}

loadedTagData.forEach(tag => {
    const createButton = document.createElement("button"); // タグを作る
    createButton.classList.add("tag_select_button");
    createButton.textContent = tag;

    createButton.addEventListener("click", tagButtonColor); // 色を変えるイベントリスナーをつける

    tagArea.appendChild(createButton); // タグエリアに挿入する

    saveButtonColor(); // 編集したら保存ボタンの色を変える
});



// ページを開いた時、タグごとのページを作る

function tagPageCreator() {
    const memoTagPage = document.querySelectorAll(".memo_page"); // メモエリアの中のタグ別ページ

    memoTagPage.forEach(memoPage => { // 先にタグ別ページをすべて消しておく
        memoPage.remove();
    });

    const tagData = localStorage.getItem("LinkBox_tags"); // localStorageからデータ（文字列）を読み込む
    let loadedTagData;

    if (tagData) {
        loadedTagData = JSON.parse(tagData); // 文字列を配列に戻す
    } else {
        loadedTagData = []; // 空なら配列を作る
    }

    const memoData = localStorage.getItem("LinkBox_items"); // localStorageからデータ（文字列）を読み込む
    let loadedMemoData; // データを配列に戻したもの

    if (memoData) {
        loadedMemoData = JSON.parse(memoData); // 文字列を配列に戻す
    } else {
        loadedMemoData = []; // 配列がなければ作る
    }

    loadedTagData.forEach(tag => {
        if (!loadedMemoData.some((memo) => memo.tags.includes(tag))) { // もしタグを使ってなかったらページを作らない
            return;
        }

        const createTagDiv = document.createElement("div"); // タグページを作る
        createTagDiv.classList.add("memo_page");
        createTagDiv.id = tag;

        const createTagTitle = document.createElement("h2"); // タグページのタイトルを作る
        createTagTitle.classList.add("page_title");
        createTagTitle.textContent = tag;

        createTagDiv.appendChild(createTagTitle); // タイトルをHTMLに挿入する

        loadedMemoData.forEach(memo => {
            if (memo.tags.includes(tag)) {
                    const createSection = document.createElement("section"); // メモ1件のsectionを作る
                    createSection.classList.add("item_container");
                    createSection.dataset.link = memo.url; // dataにurlを入れる
                    createSection.dataset.id = memo.id; // dataにidを入れる

                    const createDiv = document.createElement("div"); // メモの説明を作る
                    createDiv.classList.add("item_desc");
                    createDiv.textContent = memo.desc; // 入力した内容をdivに入れる

                    const createDiv2 = document.createElement("div"); // タグのコンテナを作る
                    createDiv2.classList.add("item_tag_wrap");

                    memo.tags.forEach(tag => {
                        const tagDiv = document.createElement("div"); // タグを作る
                        tagDiv.classList.add("item_tag");
                        tagDiv.textContent = tag; // タグの文字を入れる
                        createDiv2.appendChild(tagDiv); //タグコンテナにタグを入れる
        });

        createSection.appendChild(createDiv); // sectionの中に説明を入れる
        createSection.appendChild(createDiv2);
        createTagTitle.after(createSection); // タグページにメモを挿入する

        openEditors(createSection); // メモ1件につけているイベントリスナーをつける
            }
        });

        memoContainer.appendChild(createTagDiv); // タグページを挿入する
    });
}

tagPageCreator();






// 新しいメモを追加した時localStorageに追加する
    
function saveButtonFunc() {
    if (editorMode === "追加") {
        function getTags(button) {
            return button.textContent; // タグのテキストを取り出す関数
        }

        const tagText = Array.from(selectedTags ?? []).map(getTags); // 選択したタグを配列に変換する
        
        const newMemoItem = { // id、url、説明、タグをオブジェクトにまとめる
            id : newItemId,
            url: urlText,
            desc: descText,
            tags: tagText
        }

        const localMemoData = localStorage.getItem("LinkBox_items"); // localStorageからデータ（文字列）を読み込む
        let loadedMemos; // データを配列に戻したものを入れる変数

        if (localMemoData) {
            loadedMemos = JSON.parse(localMemoData); // データがあれば文字列を配列に戻して変数に入れる
        } else {
            loadedMemos = []; // データがなければ空の配列を作る
        }

        loadedMemos.push(newMemoItem); // 配列に新しいメモのオブジェクトを追加する

        localStorage.setItem("LinkBox_items", JSON.stringify(loadedMemos)); // localStorageに保存する

        tagPageCreator(); // タグページを更新する

        console.log("次のアイテムを追加しました：" + newMemoItem.desc);
    }
};



// タグを追加してlocalStorageに保存する、HTMLにも追加する

tagAddbutton.addEventListener("click", () => {
    if (tagAddInput.value) {
        const tagText = tagAddInput.value; // inputのテキストを変数に保存
        tagAddInput.value = ""; // inputのテキストを消去

        const localTagData = localStorage.getItem("LinkBox_tags"); // localStorageから文字列を読み込む
        let loadedTags; // 配列に戻したものを入れる変数

        if (localTagData) {
            loadedTags = JSON.parse(localTagData); // データがあれば文字列を配列に戻して変数に入れる
        } else {
            loadedTags = [];
        }

        loadedTags.push(tagText); // 配列に新しいタグを追加する
        localStorage.setItem("LinkBox_tags", JSON.stringify(loadedTags)); // localStorageに保存する

        const createButton = document.createElement("button"); // タグを作る
        createButton.classList.add("tag_select_button");
        createButton.textContent = tagText;

        createButton.addEventListener("click", tagButtonColor); // 色を変えるイベントリスナーをつける

        tagArea.appendChild(createButton); // タグエリアに挿入する

        saveButtonColor(); // 保存ボタンの色を変えるリスナーをつける

        tagAddbutton.classList.remove("filled"); // 追加ボタンの色を消す
    }
});



// 変更したら保存ボタンを光らせる関数

let isChanged = false; // 変更があったかどうか

function canSave() {
    if (editorMode === "編集") {
        const urlSame =  editingMemoData.url === urlInput.value; // urlが保存したデータと同じかどうか
        const descSame = editingMemoData.desc === descInput.value; // 概要が同じかどうか

        const currentTags = document.querySelectorAll(".tag_select_button.selected"); // 今選択しているタグを取得

        function getTags(button) { // タグのテキストを取り出す関数
            return button.textContent.trim();
        }

        const tagText = Array.from(currentTags ?? []).map(getTags); // 選択したタグを配列に変換する

        const tagSame = String(editingMemoData.tags) === String(tagText);

        if (!(urlSame && descSame && tagSame)) { // ひとつでも変更があった場合
            editorSaveButton.classList.add("changed"); // ボタンの色を変える
            isChanged = "true";
        } else {
            editorSaveButton.classList.remove("changed");
            isChanged = "false";
        }
    }
}

function saveButtonColor() { // イベントリスナーをまとめる関数　タグを生成する関数の中に入れる
    urlInput.addEventListener("input", canSave);
    descInput.addEventListener("input", canSave);

    const tagButtonss = document.querySelectorAll(".tag_select_button");

    tagButtonss.forEach(tagButton => {
        tagButton.addEventListener("click", canSave);
    });
}



// 変更したらlocalStorageを書き換える

function changedMemoSave(currentId, newUrl, newDesc, newTags) {
    const memos = JSON.parse(localStorage.getItem("LinkBox_items")); // localStorageを読み込む

    const memo = memos.find((item) => {
        return String(item.id) === String(currentId); // 同じidを見つける
    })

    memo.url = newUrl; // それぞれ新しいものに上書きする
    memo.desc = newDesc;
    memo.tags = newTags;

    localStorage.setItem("LinkBox_items", JSON.stringify(memos)); // 上書きした配列を保存する

    tagPageCreator(); // タグページを更新する
}



// 削除したらlocalStorageを書き換える

function deletedMemoSave(currentId) {
    const memos = JSON.parse(localStorage.getItem("LinkBox_items")); // localStorageを読み込む

    const memo = memos.filter((item) => {
        return String(item.id) !== String(currentId); // 違うidだけを抽出した配列を作る
    });

    localStorage.setItem("LinkBox_items", JSON.stringify(memo)); // 抽出した配列を保存する

    tagPageCreator(); // タグページを更新する
}



// Service Workerを登録する

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./serviceWorker.js");
}



// 削除しても一覧から消えない
// 被りがあったら追加しない機能　data-tagにタグをいれる？いらないかも　タグ管理画面を作る