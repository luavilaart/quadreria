REVOKE SELECT, UPDATE ON public.room_messages FROM authenticated;
REVOKE SELECT (sender_ip, sender_user_id) ON public.room_messages FROM authenticated;
GRANT SELECT (id, artist_id, sender_name, sender_email, body, piece_id, created_at, read_at) ON public.room_messages TO authenticated;
GRANT UPDATE (read_at) ON public.room_messages TO authenticated;
INSERT INTO public.taxonomy (id,kind,parent_id,slug,label_en,label_es,sort_order,status) VALUES
('medium:film-video-animation:acting','specialty','medium:film-video-animation','acting','Acting','Actuación',6,'active'),
('medium:film-video-animation:voice-acting-dubbing','specialty','medium:film-video-animation','voice-acting-dubbing','Voice acting & dubbing','Locución y doblaje',7,'active'),
('medium:film-video-animation:directing','specialty','medium:film-video-animation','directing','Directing','Dirección',8,'active'),
('medium:film-video-animation:cinematography-camera','specialty','medium:film-video-animation','cinematography-camera','Cinematography & camera','Dirección de fotografía y cámara',9,'active'),
('medium:film-video-animation:production-ad','specialty','medium:film-video-animation','production-ad','Production & assistant directing','Producción y asistencia de dirección',10,'active'),
('medium:film-video-animation:lighting-gaffer-grip','specialty','medium:film-video-animation','lighting-gaffer-grip','Lighting, gaffer & grip','Iluminación, gaffer y tramoya',11,'active'),
('medium:film-video-animation:production-sound','specialty','medium:film-video-animation','production-sound','Production sound','Sonido directo',12,'active'),
('medium:film-video-animation:art-direction-set-design','specialty','medium:film-video-animation','art-direction-set-design','Art direction & set design','Dirección de arte y escenografía',13,'active'),
('medium:film-video-animation:wardrobe-costume','specialty','medium:film-video-animation','wardrobe-costume','Wardrobe & costume','Vestuario',14,'active'),
('medium:film-video-animation:editing-color-grading','specialty','medium:film-video-animation','editing-color-grading','Editing & color grading','Edición y etalonaje',15,'active'),
('medium:film-video-animation:casting','specialty','medium:film-video-animation','casting','Casting','Casting',16,'active'),
('medium:film-video-animation:stunts','specialty','medium:film-video-animation','stunts','Stunts','Dobles de acción',17,'active'),
('medium:film-video-animation:dance-choreography','specialty','medium:film-video-animation','dance-choreography','Dance & choreography','Danza y coreografía',18,'active'),
('medium:music-sound:recording-mixing-engineer','specialty','medium:music-sound','recording-mixing-engineer','Recording & mixing engineer','Ingeniería de grabación y mezcla',7,'active'),
('medium:music-sound:live-sound-stage-crew','specialty','medium:music-sound','live-sound-stage-crew','Live sound & stage crew','Sonido en vivo y equipo de escenario',8,'active'),
('service:actors-for-projects','service','medium:film-video-animation:acting','actors-for-projects','Actors for your project','Actores para tu proyecto',22,'active'),
('service:film-crew-for-hire','service','medium:film-video-animation:cinematography-camera','film-crew-for-hire','Film crew for hire','Equipo de filmación para contratar',23,'active')
ON CONFLICT (id) DO NOTHING;