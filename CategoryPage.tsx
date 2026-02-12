import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// 【実績データ集】あとでここを編集するだけで実績を増やせます
const allWorksData: Record<string, any[]> = {
  '1': [ // Brand Movie（トップの1枚目）の実績
    { id: 'b1', title: 'Brand Movie Work 01', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'b2', title: 'Brand Movie Work 02', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ],
  '4': [ // Documentary（トップの4枚目）の実績
    { id: 'd1', title: 'Documentary Film 01', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'd2', title: 'Documentary Film 02', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ],
  // 2, 3, 5, 6番の実績も同じようにここに追加できます
};

const CategoryPage = () => {
  const { categoryId } = useParams(); // URLから「どの画像が押されたか（ID）」を取得
  
  // 該当するカテゴリーの実績を取得（なければ空の配列）
  const works = categoryId ? allWorksData[categoryId] : [];

  return (
    <div className="min-h-screen bg-wood-50 py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* 戻るボタン */}
        <Link to="/" className="text-wood-600 hover:text-wood-900 mb-8 inline-block transition-colors font-medium">
          ← トップページへ戻る
        </Link>
        
        {/* タイトル表示 */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-serif font-bold mb-12 text-wood-900"
        >
          {/* IDに合わせてタイトルを切り替え（仮） */}
          {categoryId === '1' ? 'Brand Movie' : categoryId === '4' ? 'Documentary' : 'Works'} 一覧
        </motion.h1>
        
        {/* 実績動画のグリッド */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {works && works.length > 0 ? (
            works.map((work) => (
              <motion.div 
                key={work.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="space-y-4"
              >
                {/* 動画プレイヤー */}
                <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
                  <iframe 
                    className="w-full h-full"
                    src={work.videoUrl}
                    title={work.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                {/* 動画タイトル */}
                <h3 className="text-xl font-bold text-wood-800">{work.title}</h3>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-wood-500 text-lg">このカテゴリーの実績は準備中です。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;