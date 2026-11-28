import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type ChangeEvent } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  ChevronDown,
  CircleHelp,
  ImagePlus,
  Layers2,
  LoaderCircle,
  LockKeyhole,
  Plus,
  RotateCcw,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio — Auri AI Avatar Builder" },
      {
        name: "description",
        content: "Design your next AI avatar in a beautifully simple portrait studio.",
      },
      { property: "og:title", content: "Studio — Auri AI Avatar Builder" },
      {
        property: "og:description",
        content: "Design your next AI avatar in a beautifully simple portrait studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

const sampleAvatars = [
  { id: "maya", name: "Maya Chen", role: "Creative director", image: avatarWoman },
  { id: "alex", name: "Alex Rivera", role: "Studio portrait", image: avatarMan },
  { id: "hana", name: "Hana Park", role: "Editorial style", image: avatarEastAsian },
] as const;

const looks = [
  { id: "natural", name: "Natural" },
  { id: "editorial", name: "Editorial" },
  { id: "cinematic", name: "Cinematic" },
] as const;

const backgrounds = [
  { id: "sky", name: "Soft sky" },
  { id: "peach", name: "Warm peach" },
  { id: "mint", name: "Fresh mint" },
  { id: "studio", name: "Studio gray" },
] as const;

function Studio() {
  const [selectedId, setSelectedId] = useState<string>(sampleAvatars[0].id);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [look, setLook] = useState<(typeof looks)[number]["id"]>("natural");
  const [background, setBackground] = useState<(typeof backgrounds)[number]["id"]>("sky");
  const [avatarTitle, setAvatarTitle] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const selectedAvatar = useMemo(
    () => sampleAvatars.find((avatar) => avatar.id === selectedId) ?? sampleAvatars[0],
    [selectedId],
  );
  const previewImage = customImage ?? selectedAvatar.image;
  const imageName = customImage ? "My portrait" : selectedAvatar.name;
  const displayName = avatarTitle.trim() || imageName;
  const nextBackground = backgrounds[(backgrounds.findIndex((item) => item.id === background) + 1) % backgrounds.length];

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (customImage) URL.revokeObjectURL(customImage);
    setCustomImage(URL.createObjectURL(file));
    setStatus("Your portrait is ready in the preview.");
    event.currentTarget.value = "";
  };

  const saveAvatar = async () => {
    setBusy(true);
    setStatus("");
    try {
      const image = document.querySelector<HTMLImageElement>(".portrait-image");
      const stage = document.querySelector<HTMLElement>(".portrait-stage");
      if (!image || !stage || !image.complete || image.naturalWidth === 0) {
        throw new Error("Portrait is not ready");
      }
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1280;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas is unavailable");

      context.fillStyle = getComputedStyle(stage).backgroundColor;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.beginPath();
      context.moveTo(130, 1110);
      context.lineTo(130, 420);
      context.quadraticCurveTo(130, 40, 512, 40);
      context.quadraticCurveTo(894, 40, 894, 420);
      context.lineTo(894, 1110);
      context.closePath();
      context.clip();

      const box = { x: 130, y: 40, width: 764, height: 1070 };
      const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight);
      const cropWidth = box.width / scale;
      const cropHeight = box.height / scale;
      const cropX = (image.naturalWidth - cropWidth) / 2;
      const cropY = (image.naturalHeight - cropHeight) * 0.3;
      context.filter = getComputedStyle(image).filter;
      context.drawImage(image, cropX, cropY, cropWidth, cropHeight, box.x, box.y, box.width, box.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Portrait export failed");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${displayName.toLowerCase().replaceAll(" ", "-")}-avatar.png`;
      link.click();
      URL.revokeObjectURL(url);
      setStatus("Your styled portrait is saved to your device.");
    } catch {
      setStatus("This portrait could not be downloaded. Try uploading it again.");
    } finally {
      setBusy(false);
    }
  };

  const resetStudio = () => {
    if (customImage) URL.revokeObjectURL(customImage);
    setCustomImage(null);
    setSelectedId(sampleAvatars[0].id);
    setLook("natural");
    setBackground("sky");
    setAvatarTitle("");
    setStatus("");
  };

  return (
    <div className="studio-shell">
      <header className="studio-header">
        <a className="brand-mark" href="#home" aria-label="Auri studio home">
          <span className="brand-symbol"><Layers2 size={18} strokeWidth={2.2} /></span>
          <span>Auri<span className="brand-period">.</span></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="nav-link nav-link-active" href="#editor" aria-current="page">Studio</a>
          <a className="nav-link" href="#gallery">Gallery</a>
          <a className="nav-link" href="#footer">Explore</a>
        </nav>
        <div className="header-actions">
          <span className="credits-pill"><Sparkles size={12} /> 12 credits</span>
          <Button className="profile-button" variant="outline" size="icon" aria-label="Your profile">
            <span className="profile-initials">JM</span>
          </Button>
        </div>
      </header>

      <main className="studio-main" id="home">
        <section className="page-heading" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Your creative space</p>
            <h1 id="page-title">Avatar <span>studio</span></h1>
            <p className="page-subtitle">A little imagination. A lot of you.</p>
          </div>
          <Button className="help-button" variant="ghost" size="sm" aria-label="About the avatar studio">
            <CircleHelp size={15} /><span>How it works</span>
          </Button>
        </section>

        <section className="editor-layout" id="editor" aria-label="Avatar editor">
          <div className="preview-column">
            <div className={`portrait-stage scene-${background}`}>
              <div className="preview-toolbar">
                <span className="live-pill"><span /> Live preview</span>
                <Button asChild className="download-button" variant="outline" size="sm">
                  <a href={previewImage} download={`${imageName.toLowerCase().replaceAll(" ", "-")}-original.jpg`}>
                    <ArrowDownToLine size={13} /> Save original
                  </a>
                </Button>
              </div>
              <div className="portrait-frame">
                <img
                  key={previewImage}
                  className={`portrait-image portrait-${look}`}
                  src={previewImage}
                  alt={`Avatar portrait of ${imageName}`}
                  width={1120}
                  height={1408}
                />
              </div>
              <div className="preview-dots" aria-hidden="true">
                {sampleAvatars.map((avatar) => (
                  <span key={avatar.id} className={`preview-dot${avatar.id === selectedId ? " preview-dot-active" : ""}`} />
                ))}
              </div>
              <div className="preview-caption">
                <div>
                  <p className="caption-overline">Your avatar</p>
                  <h2>{displayName}</h2>
                </div>
                <span className="resolution-pill"><span>✦</span> High resolution</span>
              </div>
            </div>
            <div className="preview-footer">
              <span><Sparkles size={12} /> Looking good. Make it yours.</span>
              <Button variant="ghost" className="reset-button" size="sm" onClick={resetStudio}>
                <RotateCcw size={12} /> Start over
              </Button>
            </div>
          </div>

          <aside className="editor-panel" aria-label="Portrait settings">
            <div className="panel-title">
              <div><p className="eyebrow">Make it yours</p><h2>Your portrait</h2></div>
              <span className="panel-step">01 <span>/ 03</span></span>
            </div>

            <div className="form-section prompt-section">
              <label className="section-heading" htmlFor="avatar-title">
                <span>Name your avatar</span><span className="optional-label">Optional</span>
              </label>
              <input
                id="avatar-title"
                className="prompt-input name-input"
                placeholder={imageName}
                value={avatarTitle}
                maxLength={32}
                onChange={(event) => setAvatarTitle(event.currentTarget.value)}
              />
              <p className="field-hint">Give your portrait a name of its own.</p>
            </div>

            <div className="form-section">
              <div className="section-heading"><span>Choose a style</span></div>
              <div className="style-options" role="group" aria-label="Portrait style">
                {looks.map((option) => (
                  <Button
                    key={option.id}
                    className={`style-option${look === option.id ? " style-option-active" : ""}`}
                    variant={look === option.id ? "secondary" : "outline"}
                    size="sm"
                    aria-pressed={look === option.id}
                    onClick={() => setLook(option.id)}
                  >
                    {look === option.id && <Check size={12} />}{option.name}
                  </Button>
                ))}
              </div>
            </div>

            <div className="form-section background-section">
              <div className="section-heading">
                <span>Background</span>
                <button
                  className="scene-current"
                  type="button"
                  aria-label="Current background"
                  onClick={() => { if (nextBackground) setBackground(nextBackground.id); }}
                >
                  {backgrounds.find((item) => item.id === background)?.name}<ChevronDown size={12} />
                </button>
              </div>
              <div className="scene-options" role="group" aria-label="Choose a background">
                {backgrounds.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    className={`scene-swatch scene-${scene.id}${background === scene.id ? " scene-swatch-active" : ""}`}
                    aria-label={scene.name}
                    aria-pressed={background === scene.id}
                    onClick={() => setBackground(scene.id)}
                  >
                    {background === scene.id && <Check size={13} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-section photo-section">
              <div className="section-heading"><span>Add your own photo</span></div>
              <Button asChild className="upload-button" variant="outline">
                <label>
                  <ImagePlus size={15} /><span>Upload a portrait</span><ArrowRight className="upload-arrow" size={13} />
                  <input
                    className="visually-hidden"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    aria-label="Upload a portrait"
                    onChange={handleUpload}
                  />
                </label>
              </Button>
            </div>

            <div className="panel-bottom">
              {status ? (
                <p className="status-message" role="status"><Check size={13} />{status}</p>
              ) : (
                <p className="privacy-note"><LockKeyhole size={12} /> Your photos stay yours, always.</p>
              )}
              <Button className="create-button" onClick={saveAvatar} disabled={busy}>
                {busy ? <LoaderCircle className="spin-icon" size={15} /> : <ArrowDownToLine size={15} />}
                {busy ? "Preparing your portrait…" : "Export my avatar"}
              </Button>
              <p className="credit-note">Your selected style, background, and name are included.</p>
            </div>
          </aside>
        </section>

        <section className="saved-looks" id="gallery" aria-labelledby="gallery-title">
          <div className="saved-heading">
            <div><p className="eyebrow">A little inspiration</p><h2 id="gallery-title">Explore portraits</h2></div>
            <Button variant="ghost" size="sm" className="browse-button" onClick={() => document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" })}>
              See all <ArrowRight size={13} />
            </Button>
          </div>
          <div className="portrait-list">
            {sampleAvatars.map((avatar) => (
              <button
                className={`portrait-card${selectedId === avatar.id && !customImage ? " portrait-card-active" : ""}`}
                key={avatar.id}
                type="button"
                aria-pressed={selectedId === avatar.id && !customImage}
                onClick={() => { setCustomImage(null); setSelectedId(avatar.id); setStatus(""); }}
              >
                <img src={avatar.image} alt="" loading="lazy" width={896} height={1120} />
                <span className="portrait-card-copy"><span>{avatar.name}</span><span>{avatar.role}</span></span>
                <span className="portrait-card-add">{selectedId === avatar.id && !customImage ? <Check size={13} /> : <Plus size={13} />}</span>
              </button>
            ))}
          </div>
        </section>

        <footer className="studio-footer" id="footer">
          <span>Made with a little imagination <span aria-hidden="true">✳</span></span>
          <span><LockKeyhole size={11} /> Your portraits stay private</span>
        </footer>
      </main>
    </div>
  );
}
