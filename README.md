ЗАДАНИЕ 1 - Архитектура и структура

1. shared/ui только презентационные компоненты, без стора и API

2. Изоляция фич по папкам, слои shared/, features/, pages/

3. Устранены лишние prop-chains

ЗАДАНИЕ 2 - Оптимизация рендеров

1. Profiler:

![header no memo](image.png)
![header memo](image-2.png)

2. React.memo
   ![before memo](image-3.png)
   ![with memo](image-5.png)
3. useMemo:
   widgets/Header => likeCount (фильтрация лайков в товарах)
   pages/ProductPage => productId (вычленение id из pathname, которое берётся из useLocation)
   pages/CartPage/CartAmount => вычисления цены
   features/ProductCard => isProductInCart (проверка в корзине ли товар)
   useCallback:
   entities/product/useProductLike => toggleLike
   features/loadMore/useLoadMore => fetchMoreProducts (передаётся в useLayoutEffect)
   features/ProductCard => handleImageLoad и handleImageError (передаются в компонент)

ЗАДАНИЕ 3 - React.Portal (Пример в компоненте features/ProductCard)

ЗАДАНИЕ 4 - useRef
Используется в компонентах ProductCard и ModalPortal - автофокус.
В компоненте Search - хранение таймера дебаунса

ЗАДАНИЕ 5 - Собственные сборки (esbuild/swc)

1. Альтернативная сборка - Vite + SWC
2. Сравнение сборок:

| Параметр            |  Webpack  |     Vite     |
| ------------------- | :-------: | :----------: |
| Время сборки        | 11.87 сек | **1.35 сек** |
| Размер JavaScript   |  727 KB   |    740 KB    |
| Размер CSS          |  49.2 KB  | **38.0 KB**  |
| Общий размер бандла |  776 KB   |    778 KB    |

ЗАДАНИЕ 6 - React 19 hooks
Добавлен useOptimistic в компоненте добавления отзывов (ReviewForm)

ЗАДАНИЕ 7 - README и демо - «Что сделано» + «Структура папок»

- Структура:
  - app - app, store, router
  - entities - основные сущности - cart, product, review, user
  - features
  - widgets
  - pages
  - shared - общее апи, картинки, UI компоненты и т.д.
    В проекте две сборки: webpack (уже был) + добавлена сборка Vite
