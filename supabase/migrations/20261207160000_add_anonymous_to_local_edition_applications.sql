-- 申請者が名前の公表を望まない場合に、公開一覧で匿名として表示するための列。
-- 既存の申請はフォームに匿名の選択肢がなかったため、すべて匿名に切り替える。

ALTER TABLE local_edition_applications
  ADD COLUMN is_anonymous BOOLEAN NOT NULL DEFAULT FALSE;

UPDATE local_edition_applications SET is_anonymous = TRUE;

COMMENT ON COLUMN local_edition_applications.is_anonymous IS
  'true=公開一覧では担当者名を匿名として表示する';
