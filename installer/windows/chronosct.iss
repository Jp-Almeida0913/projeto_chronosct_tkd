#define MyAppName "ChronosCT TKD"
#define MyAppVersion "1.0.1"
#define MyAppExeName "ChronosCT.exe"

[Setup]
AppId={{A71C8D32-5B49-4E87-9D62-8F31B46A209C}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher=Projeto ChronosCT TKD

DefaultDirName={autopf}\ChronosCT TKD
DefaultGroupName=ChronosCT TKD

OutputDir=..\..\dist-installer
OutputBaseFilename=ChronosCT-Setup

Compression=lzma2
SolidCompression=yes
WizardStyle=modern

PrivilegesRequired=admin
ArchitecturesAllowed=x64
ArchitecturesInstallIn64BitMode=x64

UninstallDisplayName={#MyAppName}
UninstallDisplayIcon={app}\{#MyAppExeName}

[Languages]
Name: "brazilianportuguese"; MessagesFile: "compiler:Languages\BrazilianPortuguese.isl"

[Tasks]
Name: "desktopicon"; Description: "Criar atalho na área de trabalho"; GroupDescription: "Atalhos adicionais:"; Flags: unchecked

[Files]
Source: "..\..\dist\ChronosCT\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\ChronosCT TKD"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\ChronosCT TKD"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Abrir ChronosCT TKD"; Flags: postinstall nowait skipifsilent
