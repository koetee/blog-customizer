import { clsx } from 'clsx';
import { useEffect, useRef, useState } from 'react';
import {
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { FormEvent } from 'react';
import type { ArticleStateType, OptionType } from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [draftSettings, setDraftSettings] =
    useState<ArticleStateType>(defaultArticleState);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent): void => {
      if (event.target instanceof Node && !settingsRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick, true);

    return (): void => {
      document.removeEventListener('click', handleOutsideClick, true);
    };
  }, [isOpen]);

  const togglePanel = (): void => {
    setIsOpen((wasOpen) => !wasOpen);
  };

  const updateDraft = (field: keyof ArticleStateType, option: OptionType): void => {
    setDraftSettings((settings) => ({ ...settings, [field]: option }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onApply(draftSettings);
  };

  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setDraftSettings(defaultArticleState);
    onApply(defaultArticleState);
  };

  return (
    <div className={styles.settings} ref={settingsRef}>
      <ArrowButton isOpen={isOpen} onClick={togglePanel} />
      <aside className={clsx(styles.container, { [styles.container_open]: isOpen })}>
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>
          <Select
            title="Шрифт"
            options={fontFamilyOptions}
            selected={draftSettings.fontFamilyOption}
            onChange={(option) => updateDraft('fontFamilyOption', option)}
          />
          <RadioGroup
            name="radio"
            title="Размер шрифта"
            options={fontSizeOptions}
            selected={draftSettings.fontSizeOption}
            onChange={(option) => updateDraft('fontSizeOption', option)}
          />
          <Select
            title="Цвет шрифта"
            options={fontColors}
            selected={draftSettings.fontColor}
            onChange={(option) => updateDraft('fontColor', option)}
          />
          <Separator />
          <Select
            title="Цвет фона"
            options={backgroundColors}
            selected={draftSettings.backgroundColor}
            onChange={(option) => updateDraft('backgroundColor', option)}
          />
          <Select
            title="Ширина контента"
            options={contentWidthArr}
            selected={draftSettings.contentWidth}
            onChange={(option) => updateDraft('contentWidth', option)}
          />
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
