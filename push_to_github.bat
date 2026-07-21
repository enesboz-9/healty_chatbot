@echo off
REM ============================================================
REM  Bu projeyi https://github.com/enesboz-9/healty_chatbot
REM  reposuna push eder. Bu dosyayi proje klasorunun icinde
REM  (package.json ile ayni yerde) cift tiklayarak calistirin.
REM
REM  On kosullar:
REM   - Bilgisayarinizda Git kurulu olmali (git --version ile kontrol edin)
REM   - GitHub'da enesboz-9/healty_chatbot reposu olusturulmus olmali
REM     (bos repo olmali, README/LICENSE eklemeden olusturun)
REM   - Push sirasinda GitHub kullanici adi/sifre sorarsa, sifre yerine
REM     bir Personal Access Token (PAT) girmeniz gerekir:
REM     https://github.com/settings/tokens -> Generate new token (classic)
REM     "repo" yetkisini isaretleyin.
REM ============================================================

setlocal

set REPO_URL=https://github.com/enesboz-9/healty_chatbot.git

REM Script'in bulundugu klasore gec
cd /d "%~dp0"

echo.
echo [1/6] Git kurulu mu kontrol ediliyor...
git --version >nul 2>&1
if errorlevel 1 (
    echo HATA: Git bulunamadi. Once https://git-scm.com/download/win adresinden Git kurun.
    pause
    exit /b 1
)

echo [2/6] .gitignore kontrol ediliyor...
if not exist ".gitignore" (
    echo node_modules/> .gitignore
    echo .next/>> .gitignore
)

echo [3/6] Git deposu hazirlaniyor...
if not exist ".git" (
    git init
    git branch -M main
)

echo [4/6] Uzak depo (origin) ayarlaniyor...
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%

echo [5/6] Dosyalar ekleniyor ve commit yapiliyor...
git add .
git commit -m "Belirti asistani chatbot - ilk surum"

echo [6/6] GitHub'a push ediliyor...
git push -u origin main

if errorlevel 1 (
    echo.
    echo Push basarisiz oldu. Olasi nedenler:
    echo  - GitHub'da giris yapmamis olabilirsiniz ^(kullanici adi + Personal Access Token gerekir^)
    echo  - Repo adresi/izinleri hatali olabilir
    echo  - Uzak repoda zaten dosya varsa 'git push -u origin main --force' gerekebilir
    pause
    exit /b 1
)

echo.
echo Basarili! Proje https://github.com/enesboz-9/healty_chatbot adresine push edildi.
pause
