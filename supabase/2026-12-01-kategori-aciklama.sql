-- Kategorilere kısa açıklama (vitrindeki kategori tabelasında görünür). Tekrar çalıştırılabilir.
alter table public.categories add column if not exists description_tr text;
alter table public.categories add column if not exists description_en text;
update public.categories c set description_tr = d.tr, description_en = d.en
from (values
  ('elbise', 'Tahta kalıplarla basılmış kumaşlardan elbiseler ve giysiler.', 'Dresses and clothing cut from wooden-block printed cloth.'),
  ('kimono', 'El baskı kimonolar; elbisenin, mayonun ya da günlük kıyafetin üstüne.', 'Hand block-printed kimonos, over a dress, a swimsuit or everyday clothes.'),
  ('kaftan', 'Bol kesim, el baskı kaftanlar.', 'Loose, hand block-printed kaftans.'),
  ('pareo', 'El baskı pareolar ve şallar; plajdan şehre.', 'Hand block-printed pareos and shawls, from the beach to the city.'),
  ('yatak', 'Tahta kalıplarla basılmış yorganlar ve pikeler.', 'Quilts and bedspreads printed with wooden blocks.'),
  ('sofra', 'Runner, supla ve peçeteler; sofraya el baskı desenler.', 'Runners, placemats and napkins: block-printed patterns for the table.'),
  ('canta', 'El baskı kumaştan çantalar ve makyaj çantaları.', 'Bags and pouches in hand block-printed cloth.')
) as d(id, tr, en)
where c.id = d.id and c.description_tr is null;
select id, description_tr from public.categories order by sort;
